import { createServer } from "node:http";
import { handleInquiry } from "./inquiries.mjs";
import { accessSync, constants } from "node:fs";
import { dirname } from "node:path";

const origin = new URL(process.env.FRONTEND_URL).origin;
if (!process.env.INQUIRY_FILE)
  throw Error("Set INQUIRY_FILE to a path on persistent storage");
accessSync(dirname(process.env.INQUIRY_FILE), constants.W_OK);

createServer((req, res) => {
  if (req.url === "/health" && req.method === "GET") return res.end("ok");
  if (req.url !== "/api/inquiries") return res.writeHead(404).end();
  if (req.headers.origin !== origin) return res.writeHead(403).end();
  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") return res.writeHead(204).end();
  return handleInquiry(req, res);
}).listen(Number(process.env.PORT || 10000), "0.0.0.0");
