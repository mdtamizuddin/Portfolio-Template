"use client";

import { useEffect, useState } from "react";
import Button from "@/components/Button";

type Settings = {
  hero?: { title?: string; subtitle?: string; avatar?: string };
  about?: { bio?: string; resumeUrl?: string };
  contact?: { location?: string };
};

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState<Settings>({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    (async () => {
      const res = await fetch("/api/settings", { cache: "no-store" });
      const data = await res.json();
      setSettings(data || {});
    })();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    const form = new FormData(e.currentTarget);
    const hero = { title: form.get("hero_title") as string, subtitle: form.get("hero_subtitle") as string, avatar: form.get("hero_avatar") as string };
    const about = { bio: form.get("about_bio") as string, resumeUrl: form.get("about_resume") as string };
    const contact = { location: form.get("contact_location") as string };
    await fetch("/api/settings", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ hero, about, contact }) });
    setSaving(false);
  }

  return (
    <div>
      <h2 className="mb-4 text-base font-semibold">Site Settings</h2>
      <form onSubmit={onSubmit} className="grid grid-cols-1 gap-6">
        <fieldset className="rounded-lg border p-4">
          <legend className="px-2 text-sm font-medium">Hero</legend>
          <div className="mt-2 grid grid-cols-1 gap-3">
            <input name="hero_title" placeholder="Title" defaultValue={settings.hero?.title || ""} className="rounded border px-3 py-2" />
            <input name="hero_subtitle" placeholder="Subtitle" defaultValue={settings.hero?.subtitle || ""} className="rounded border px-3 py-2" />
            <input name="hero_avatar" placeholder="Avatar URL" defaultValue={settings.hero?.avatar || ""} className="rounded border px-3 py-2" />
          </div>
        </fieldset>
        <fieldset className="rounded-lg border p-4">
          <legend className="px-2 text-sm font-medium">About</legend>
          <div className="mt-2 grid grid-cols-1 gap-3">
            <textarea name="about_bio" rows={4} placeholder="Bio" defaultValue={settings.about?.bio || ""} className="rounded border px-3 py-2" />
            <input name="about_resume" placeholder="Resume URL" defaultValue={settings.about?.resumeUrl || ""} className="rounded border px-3 py-2" />
          </div>
        </fieldset>
        <fieldset className="rounded-lg border p-4">
          <legend className="px-2 text-sm font-medium">Contact</legend>
          <div className="mt-2 grid grid-cols-1 gap-3">
            <input name="contact_location" placeholder="Location" defaultValue={settings.contact?.location || ""} className="rounded border px-3 py-2" />
          </div>
        </fieldset>
        <div>
          <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save Settings"}</Button>
        </div>
      </form>
    </div>
  );
}


