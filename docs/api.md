# Public inquiry API

A visitor can read service health and submit an inquiry. The browser sends JSON to the API origin configured at build time. The Node service validates and inserts one row through Drizzle. Database credentials are server-only. Staff access requires separate database permissions. There are no public read, list, update or delete routes for inquiries.

## GET /health

Returns 200 with plain text `ok` after a database read. A database failure returns 503. The root route returns 404.

## POST /api/inquiries

Use Content-Type application/json and the exact FRONTEND_URL origin. Browser preflight uses OPTIONS and gets 204. Send a fresh UUID in Idempotency-Key for each new submission and reuse it on retry. Without a key, every request is independent. Origin checking controls browser access and provides no sender authentication.

```json
{"name":"Test User","email":"test@example.org","service":"Collaboration","company":"","budget":"","message":"Please discuss a short film."}
```

Name is required up to 120 characters. Email is required up to 254. Message is required up to 4000. Service must match shared/services.ts or Collaboration. Company and budget are optional strings up to 120. The optional website trap must be empty. Unknown fields are rejected. The body limit is 20000 bytes.

Success and identical retries return 201 with `{"message":"Received"}`. Only show success after 201. Preserve entered data on errors. Error bodies use a message string. Status codes include 400 for invalid data, 403 for a different origin, 404 for unknown paths, 405 for unsupported methods, 409 for changed data using an existing key, 413 for large bodies, 415 for non-JSON, 429 for throttling and 503 for service failure. Retry a timeout with the same key. Respect Retry-After on 429.

The in-process guard allows 10 POST attempts per direct peer per minute. A proxy can share that quota across users. Configure per-client throttling at a trusted edge before higher traffic or multiple replicas. Forwarded headers are not trusted. No email is sent.
