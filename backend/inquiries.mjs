import { appendFile } from "node:fs/promises";
import { join } from "node:path";
import { homedir } from "node:os";
export function setup(server) {
  server.middlewares.use("/api/inquiries", handleInquiry);
}
export async function handleInquiry(req, res) {
  if (
    req.method !== "POST" ||
    req.headers["content-type"] !== "application/json"
  )
    return res.writeHead(405).end();
  try {
    let body = "";
    for await (const chunk of req.setEncoding("utf8")) {
      body += chunk;
      if (body.length > 20000) return res.writeHead(413).end();
    }
    const data = JSON.parse(body);
    if (
      !["name", "email", "message", "service"].every(
        (k) => typeof data[k] === "string" && data[k].trim(),
      ) ||
      !/^\S+@\S+$/.test(data.email)
    )
      return res.writeHead(400).end();
    await appendFile(
      process.env.INQUIRY_FILE ||
        join(homedir(), "Documents", "olive-inquiries.ndjson"),
      JSON.stringify({ date: new Date(), data }) + "\n",
    );
    res.writeHead(201).end();
  } catch {
    res.writeHead(500).end();
  }
}
