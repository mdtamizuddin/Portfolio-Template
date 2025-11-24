import SectionTitle from "@/components/SectionTitle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Professional services: Web Development, API Integration, SEO, and more.",
};

const services = [
  { icon: "💻", title: "Web Development", desc: "Modern, responsive websites and web apps with Next.js." },
  { icon: "🔗", title: "API Integration", desc: "RESTful integrations, SSR/SSG data fetching, and caching." },
  { icon: "⚙️", title: "Performance", desc: "Lighthouse improvements, Core Web Vitals, and best practices." },
  { icon: "🔎", title: "SEO", desc: "Technical SEO, metadata, structured data, and sitemaps." },
];

export default function ServicesPage() {
  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="Services" subtitle="How I can help" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <div
            key={s.title}
            className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="text-2xl">{s.icon}</div>
            <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{s.title}</h3>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


