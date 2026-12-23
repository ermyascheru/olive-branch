import { useState } from "react";
import { submitInquiry } from "../services/api";
import { titles } from "../data/content";
import { info } from "../components/Layout";
import { Art } from "../components/Art";
export function Contact() {
  const [status, set] = useState("");
  const Heading = "h1";
  return (
    <section className="light split">
      <div className="info">
        <small>Get in touch</small>
        <Heading className="pageTitle">
          Let’s Create
          <br />
          Something Great
          <br />
          <i>Together.</i>
        </Heading>
        {info}
        <Art name="leaf" />
      </div>
      <form
        aria-label="Project inquiry"
        onSubmit={async (e) => {
          e.preventDefault();
          const form = e.currentTarget;
          if (status === "Saving…") return;
          set("Saving…");
          try {
            await submitInquiry(form);
            form.reset();
            set("Thank you. Your inquiry has been received.");
          } catch (error) {
            set(error instanceof Error ? error.message : "Please retry.");
          }
        }}
      >
        <label>
          Full name
          <input required pattern=".*\S.*" name="name" maxLength={120} />
        </label>
        <label>
          Email address
          <input required type="email" name="email" maxLength={254} />
        </label>
        <label>
          Company (optional)
          <input name="company" maxLength={120} />
        </label>
        <label>
          Service required
          <select
            required
            aria-label="Service required"
            name="service"
            defaultValue={
              titles[
                Number(
                  new URLSearchParams(location.search).get("service") ?? -1,
                )
              ] || ""
            }
          >
            <option value="">Service required</option>
            {titles.map((t) => (
              <option key={t}>{t}</option>
            ))}
            <option>Collaboration</option>
          </select>
        </label>
        <label>
          Budget (optional)
          <input name="budget" maxLength={120} />
        </label>
        <label>
          Your message
          <textarea required name="message" maxLength={4000} rows={5} />
        </label>
        <input hidden name="website" autoComplete="off" tabIndex={-1} />
        <button className="btn" disabled={status === "Saving…"}>
          Send Message ↗
        </button>
        <div role="status">{status}</div>
      </form>
    </section>
  );
}
