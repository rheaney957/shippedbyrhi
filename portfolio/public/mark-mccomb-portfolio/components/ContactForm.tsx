"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Send } from "lucide-react";
import { profile } from "@/lib/data";

type Fields = { name: string; email: string; subject: string; message: string };
const empty: Fields = { name: "", email: "", subject: "", message: "" };
const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT;
const inputs = [
  ["name", "Name", "text", "name"],
  ["email", "Email", "email", "email"],
  ["subject", "Subject", "text", "off"],
] as const;

function validate(v: Fields) {
  const e: Partial<Fields> = {};
  if (v.name.trim().length < 2) e.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "Enter a valid email address, like name@example.com.";
  if (v.subject.trim().length < 3) e.subject = "Add a short subject.";
  if (v.message.trim().length < 20) e.message = "Write at least 20 characters so I have enough context to reply.";
  return e;
}

export function ContactForm() {
  const [v, setV] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Fields>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const set = (k: keyof Fields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setV({ ...v, [k]: e.target.value });

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate(v);
    setErrors(errs);
    if (Object.keys(errs).length) return;

    if (!endpoint) {
      // No backend configured: hand the message to the visitor's email app.
      const body = `${v.message}\n\n${v.name} (${v.email})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
      setStatus("success");
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(v) });
      if (!res.ok) throw new Error(String(res.status));
      setV(empty);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="glass space-y-5 p-6">
      {inputs.map(([k, label, type, auto]) => (
        <div key={k}>
          <label htmlFor={k} className="mb-1.5 block text-sm text-slate-300">{label}</label>
          <input id={k} name={k} type={type} autoComplete={auto} value={v[k]} onChange={set(k)} className="field" aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `${k}-err` : undefined} />
          {errors[k] && <p id={`${k}-err`} className="mt-1 text-sm text-rose-400">{errors[k]}</p>}
        </div>
      ))}
      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm text-slate-300">Message</label>
        <textarea id="message" name="message" rows={5} value={v.message} onChange={set("message")} className="field" aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} />
        {errors.message && <p id="message-err" className="mt-1 text-sm text-rose-400">{errors.message}</p>}
      </div>
      <button type="submit" disabled={status === "sending"} className="btn bg-sky-400 text-ink hover:bg-sky-300 disabled:opacity-60">
        <Send size={16} aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className={`text-sm ${status === "error" ? "text-rose-400" : "text-emerald-400"}`}>
        {status === "success" && (endpoint ? "Message sent. I will reply by email." : `Opening your email app. If nothing opens, write to ${profile.email}.`)}
        {status === "error" && `The message was not sent. Try again, or email ${profile.email}.`}
      </p>
    </form>
  );
}
