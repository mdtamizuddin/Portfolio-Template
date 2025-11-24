"use client";

import { useState } from "react";
import Button from "@/components/Button";

export default function ContactForm() {
  const [status, setStatus] = useState<null | { ok: boolean; message: string }>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      setStatus({ ok: res.ok, message: data.message || (res.ok ? "Sent!" : "Error") });
      if (res.ok) (e.currentTarget as HTMLFormElement).reset();
    } catch (err) {
      setStatus({ ok: false, message: "Network error" });
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Name</label>
        <input name="name" required className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Email</label>
        <input name="email" type="email" required className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium text-zinc-800 dark:text-zinc-200">Message</label>
        <textarea name="message" rows={5} required className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
      </div>
      <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</Button>
      {status && (
        <p className={`text-sm ${status.ok ? "text-emerald-600" : "text-red-600"}`}>{status.message}</p>
      )}
    </form>
  );
}


