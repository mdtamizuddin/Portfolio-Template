import SectionTitle from "@/components/SectionTitle";
import BlogCard from "@/components/BlogCard";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog",
  description: "Articles on Next.js, TypeScript, and building great UIs.",
};

export default async function BlogPage() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/posts`, { cache: "no-store" });
  const posts = await res.json();
  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="Blog" subtitle="Latest writings" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {posts.map((p: any) => (
          <BlogCard key={p.slug} post={p} />
        ))}
      </div>
    </div>
  );
}


