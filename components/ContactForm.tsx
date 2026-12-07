"use client";

import { useState } from "react";
import { getAdSource, trackEvent } from "@/lib/ad-tracking";
import { site } from "@/lib/site";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "ok" } | { kind: "err"; message: string };

export default function ContactForm({ heading }: { heading?: string }) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ kind: "sending" });
    const data = { ...Object.fromEntries(new FormData(e.currentTarget).entries()), adSource: getAdSource() };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        trackEvent("Contact");
        setStatus({ kind: "ok" });
        (e.target as HTMLFormElement).reset();
      } else {
        setStatus({ kind: "err", message: body.error || "Something went wrong. Please call or email us instead." });
      }
    } catch {
      setStatus({ kind: "err", message: "We couldn't send that. Please call or email us instead." });
    }
  }

  if (status.kind === "ok") {
    return (
      <div className="form-status ok" role="status">
        Thanks. Your request is in, and we will be in touch within one business day.
      </div>
    );
  }

  return (
    <form className="card quote-form" onSubmit={onSubmit}>
      {heading && <h2 className="quote-title">{heading}</h2>}
      <div className="field">
        <label htmlFor="name">Name</label>
        <input id="name" name="name" required autoComplete="name" maxLength={100} />
      </div>
      <div className="field">
        <label htmlFor="farm">Company name</label>
        <input id="farm" name="farm" required autoComplete="organization" maxLength={150} />
      </div>
      <div className="field">
        <label htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={150} />
      </div>
      <div className="field">
        <label htmlFor="phone">Phone <span className="optional">(optional)</span></label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      {status.kind === "err" && <div className="form-status err" role="alert">{status.message}</div>}
      <div>
        <button className="btn btn-primary" type="submit" disabled={status.kind === "sending"}>
          {status.kind === "sending" ? "Sending..." : "Request a quote"}
        </button>
      </div>
      <p className="quote-alt">We reply within one business day.</p>
      <p className="quote-alt">
        Call or Text <a href={`tel:${site.phone}`}>{site.phone}</a>
      </p>
    </form>
  );
}
