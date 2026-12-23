export async function submitInquiry(form: HTMLFormElement) {
  const data = JSON.stringify(Object.fromEntries(new FormData(form)));
  const key = form.dataset.requestId || crypto.randomUUID();
  form.dataset.requestId = key;
  const endpoint =
    (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/inquiries";
  let response;
  try {
    response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Idempotency-Key": key },
      body: data,
      signal: AbortSignal.timeout(60000),
    });
  } catch {
    throw Error("Connection interrupted. Check your connection and retry.");
  }
  if (response.status === 429)
    throw Error("Too many requests. Please wait a minute and retry.");
  if (response.status === 409) {
    delete form.dataset.requestId;
    throw Error(
      "An earlier version was received. Submit again only for a new inquiry.",
    );
  }
  if (response.status === 400 || response.status === 413)
    throw Error("Check your email and all required fields, then retry.");
  if (response.status !== 201)
    throw Error("We couldn’t save your inquiry. Please retry or email us.");
  delete form.dataset.requestId;
}
