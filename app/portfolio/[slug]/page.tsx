/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Metadata } from "next";
import Button from "@/components/Button";
import ProjectGallery from "@/components/ProjectGallery";

export async function generateStaticParams() {
  // Optional: fetch slugs from API/DB to prerender
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/projects`, { cache: "no-store" });
    const items = await res.json();
    return items.map((p: any) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/projects/${slug}`, { cache: "no-store" });
    if (!res.ok) return { title: "Project" };
    const project = await res.json();
    return { title: project.title, description: project.description };
  } catch {
    return { title: "Project" };
  }
}

export default async function ProjectDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/projects/${slug}`, { cache: "no-store" });
  if (!res.ok) return <div className="py-16">Project not found.</div> as any;
  const project = await res.json();
  if (!project) return <div className="py-16">Project not found.</div>;
  return (
    <div className="py-12 sm:py-16">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">{project.title}</h1>
        <div className="flex gap-3">
          <Button href={project.demo}>Live Demo</Button>
          <Button href={project.github} variant="secondary">GitHub</Button>
        </div>
      </div>

      <p className="mt-3 max-w-3xl text-zinc-700 dark:text-zinc-300">{project.description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies?.map((t) => (
          <span key={t} className="rounded-md bg-zinc-100 px-2 py-1 text-xs text-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">{t}</span>
        ))}
      </div>

      <ProjectGallery images={project.images || []} alt={project.title} />

      <div className="mt-8">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">Features</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
          {project.features?.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}


