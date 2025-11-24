"use client";

import { useState } from "react";
import Button from "@/components/Button";
import SectionTitle from "@/components/SectionTitle";

export default function AdminLoginPage() {
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      window.location.href = "/admin";
    } else {
      const data = await res.json();
      setError(data.message || "Login failed");
    }
    setLoading(false);
  }

  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="Admin Login" subtitle="Restricted area" />
      <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4">
        <div>
          <label className="mb-1 block text-sm font-medium">Username</label>
          <input name="username" required className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">Password</label>
          <input name="password" type="password" required className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm dark:border-zinc-700 dark:bg-zinc-900" />
        </div>
        <Button type="submit" disabled={loading}>{loading ? "Signing in..." : "Sign in"}</Button>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </div>
  );
}


