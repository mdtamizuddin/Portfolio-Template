"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  cover: string;
  content: string;
};

export default function AdminPostsPage() {
  const [items, setItems] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setItems(data);
      setLoading(false);
    })();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.date = new Date().toISOString();
 const res = await fetch("/api/posts", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });   
    if (res.ok) {
      const created = await res.json();
      setItems((prev) => [created, ...prev]);
      setFormOpen(false);
      (e.target as HTMLFormElement).reset();
    }
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold">Posts</h2>
        <Button onClick={() => setFormOpen((v) => !v)} variant="secondary">{formOpen ? "Close" : "New Post"}</Button>
      </div>
      {formOpen && (
        <form onSubmit={onSubmit} className="mb-6 grid grid-cols-1 gap-3 rounded-lg border p-4">
          <input name="slug" placeholder="slug" required className="rounded border px-3 py-2" />
          <input name="title" placeholder="title" required className="rounded border px-3 py-2" />
          <input name="excerpt" placeholder="excerpt" className="rounded border px-3 py-2" />
          <input name="cover" placeholder="cover URL" className="rounded border px-3 py-2" />
          <textarea name="content" rows={6} placeholder="content" className="rounded border px-3 py-2" />
          <Button type="submit">Create</Button>
        </form>
      )}
      {loading ? (
        <p>Loading…</p>
      ) : (
        <ul className="divide-y">
          {items.map((p) => (
            <li key={p.slug} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{p.title}</p>
                <p className="text-sm text-zinc-500">{p.slug}</p>
              </div>
              <div className="flex gap-2">
                <Button href={`/blog/${p.slug}`} variant="ghost">View</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}


