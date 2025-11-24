import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "A collection of my projects and case studies.",
};

export default async function PortfolioPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/projects`, { cache: "no-store" });
  const projects = await res.json();
  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="Portfolio" subtitle="Selected work" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p: any) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  );
}


