import { randomUUID } from "node:crypto";
import { createServer } from "node:http";
import { z } from "zod";
import { schema } from "./validation.ts";
import type { Store } from "./db/store.ts";

export function api(
  store: Pick<Store, "ready" | "save">,
  origin: string,
  limit = 10,
) {
  const buckets = new Map<string, { count: number; until: number }>();
  const server = createServer(
    { requestTimeout: 20000, headersTimeout: 10000 },
    async (req, res) => {
      const start = Date.now();
      res.on("finish", () =>
        console.log(
          JSON.stringify({
            event: "request",
            status: res.statusCode,
            ms: Date.now() - start,
          }),
        ),
      );
      res.setHeader("Cache-Control", "no-store");
      res.setHeader("X-Content-Type-Options", "nosniff");
      res.setHeader(
        "Content-Security-Policy",
        "default-src 'none'; frame-ancestors 'none'",
      );
      const reply = (status: number, message: string) => {
        res.writeHead(status, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message }));
      };
      try {
        if (req.url === "/health" && req.method === "GET") {
          await store.ready();
          res.end("ok");
          return;
        }
        if (req.url !== "/api/inquiries") return reply(404, "Unknown route");
        if (req.headers.origin !== origin) return reply(403, "Origin denied");
        res.setHeader("Access-Control-Allow-Origin", origin);
        res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
        res.setHeader(
          "Access-Control-Allow-Headers",
          "Content-Type, Idempotency-Key",
        );
        if (req.method === "OPTIONS") {
          res.writeHead(204).end();
          return;
        }
        if (req.method !== "POST") return reply(405, "POST required");
        const key = req.socket.remoteAddress || "local";
        const bucket = buckets.get(key);
        const current =
          bucket && bucket.until > start
            ? bucket
            : { count: 0, until: start + 60000 };
        if (buckets.size > 5000)
          for (const [ip, b] of buckets)
            if (b.until <= start) buckets.delete(ip);
        if (!bucket && buckets.size >= 10000) return reply(429, "Busy");
        buckets.set(key, current);
        if (++current.count > limit) {
          res.setHeader("Retry-After", "60");
          return reply(429, "Retry later");
        }
        if (
          req.headers["content-type"]?.split(";")[0].trim() !==
          "application/json"
        )
          return reply(415, "JSON required");
        const id = z
          .uuid()
          .safeParse(req.headers["idempotency-key"] ?? randomUUID());
        if (!id.success) return reply(400, "Invalid request key");
        let size = 0;
        const chunks: Buffer[] = [];
        for await (const chunk of req.iterator({ destroyOnReturn: false })) {
          size += chunk.length;
          if (size > 20000) {
            req.resume();
            return reply(413, "Body too large");
          }
          chunks.push(chunk);
        }
        let input: unknown;
        try {
          input = JSON.parse(Buffer.concat(chunks).toString());
        } catch {
          return reply(400, "Invalid JSON");
        }
        const data = schema.safeParse(input);
        if (
          !data.success ||
          Object.values(data.data).some((v) => v.includes("\0"))
        )
          return reply(400, "Invalid fields");
        if (!(await store.save(id.data, data.data)))
          return reply(409, "Request key reused");
        reply(201, "Received");
      } catch {
        console.error("service_unavailable");
        reply(503, "Service unavailable");
      }
    },
  );
  return server;
}
