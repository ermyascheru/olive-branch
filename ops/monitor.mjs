const urls = [process.env.SITE_URL, process.env.API_URL];
if (urls.some((u) => !u)) throw Error("Set SITE_URL and API_URL");
for (const [i, base] of urls.entries()) {
  const url = new URL(i ? "/health" : "/contact", base);
  const start = Date.now();
  const res = await fetch(url, { signal: AbortSignal.timeout(90000) });
  const text = await res.text();
  if (!res.ok || !(i ? text === "ok" : text.includes('id="root"')))
    throw Error("Unexpected response from " + url.host);
  console.log(url.host, res.status, Date.now() - start, "ms");
}
