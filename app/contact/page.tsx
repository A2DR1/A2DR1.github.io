"use client";

import { useState, FormEvent } from "react";
import { A, Page, PageTitle, SectionTitle } from "@/components/ui";

type FormState = "idle" | "loading" | "success" | "error";

const inputClass =
  "w-full bg-card border border-line rounded-md px-3 py-2 text-ink text-[0.95rem] placeholder-faint focus:outline-none focus:border-link focus:ring-1 focus:ring-link/30";

export default function ContactPage() {
  const [state, setState] = useState<FormState>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setState("loading");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setState("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(data.error ?? "Something went wrong. Please try again.");
        setState("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setState("error");
    }
  };

  return (
    <Page>
      <PageTitle
        title="Contact"
        intro="I'm open to research collaborations, Summer 2027 internships, and full-time roles starting in 2027."
      />

      <dl className="grid grid-cols-[6rem_1fr] gap-y-2 text-[0.95rem]">
        <dt className="text-dim">Email</dt>
        <dd>
          <A href="mailto:austinsz@umich.edu">austinsz@umich.edu</A>
        </dd>
        <dt className="text-dim">LinkedIn</dt>
        <dd>
          <A href="https://www.linkedin.com/in/austin-zj-shen">austin-zj-shen</A>
        </dd>
        <dt className="text-dim">GitHub</dt>
        <dd>
          <A href="https://github.com/A2DR1">A2DR1</A>
        </dd>
        <dt className="text-dim">CV</dt>
        <dd>
          <A href="/austin_shen_cv.pdf">PDF</A>
        </dd>
        <dt className="text-dim">Location</dt>
        <dd className="text-muted">Ann Arbor, MI</dd>
      </dl>

      <SectionTitle>Send a message</SectionTitle>

      {state === "success" ? (
        <div className="rounded-md border border-line bg-card p-5">
          <p className="text-ink font-medium">Thanks, your message was sent.</p>
          <p className="text-muted text-sm mt-1">I&apos;ll get back to you within 1 to 2 business days.</p>
          <button onClick={() => setState("idle")} className="mt-3 text-sm text-link hover:underline">
            Send another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
          <div>
            <label htmlFor="name" className="block text-sm text-muted mb-1">
              Name
            </label>
            <input
              id="name"
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm text-muted mb-1">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="message" className="block text-sm text-muted mb-1">
              Message
            </label>
            <textarea
              id="message"
              required
              rows={6}
              value={formData.message}
              onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
              className={`${inputClass} resize-y`}
            />
          </div>

          {state === "error" && errorMsg && (
            <p role="alert" className="text-sm text-red-700">
              {errorMsg}
            </p>
          )}

          <button
            type="submit"
            disabled={state === "loading"}
            className="px-4 py-2 rounded-md bg-navy hover:bg-navy/90 disabled:opacity-60 text-white text-sm font-medium"
          >
            {state === "loading" ? "Sending…" : "Send"}
          </button>
        </form>
      )}
    </Page>
  );
}
