import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

type Post = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  cover: string;
};

// ✅ Helper: Fetch all posts (with absolute URL)
async function getPosts(): Promise<Post[]> {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"; // update to your production domain
  const res = await fetch(`${baseUrl}/api/posts`, {
    next: { revalidate: 0 }, // always fresh (dynamic)
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

// ✅ Tell Next.js this page is dynamic (since we fetch live data)
export const dynamic = "force-dynamic";

// ✅ Generate metadata dynamically
export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const posts = await getPosts();
  const post = posts.find((p) => p.slug === params.slug);
  return {
    title: post ? post.title : "Post Not Found",
    description: post?.excerpt ?? "Read the latest post.",
  };
}

// ✅ Page Component
export default async function BlogDetails({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const posts = await getPosts();
  const { slug } = await params;
  const postIndex = posts.findIndex((p) => p.slug === slug);
  const post = posts[postIndex];

  if (!post) return <div className="py-16 text-center">Post not found.</div>;

  const prev = posts[postIndex - 1];
  const next = posts[postIndex + 1];

  return (
    <article className="prose prose-zinc mx-auto max-w-3xl py-12 dark:prose-invert">
      <h1 className="mb-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        {post.title}
      </h1>
      <time className="text-sm text-zinc-500 dark:text-zinc-400">
        {new Date(post.date).toDateString()}
      </time>

      <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-lg border border-zinc-200 dark:border-zinc-800">
        <Image
          src={post.cover}
          alt={post.title}
          fill
          className="object-contain p-6"
        />
      </div>

      <div className="mt-6 whitespace-pre-wrap">{post.content}</div>

      <hr className="my-8 border-zinc-200 dark:border-zinc-800" />

      <div className="flex items-center justify-between text-sm">
        <div>
          {prev && (
            <Link
              href={`/blog/${prev.slug}`}
              className="text-zinc-700 underline dark:text-zinc-300"
            >
              ← {prev.title}
            </Link>
          )}
        </div>
        <div>
          {next && (
            <Link
              href={`/blog/${next.slug}`}
              className="text-zinc-700 underline dark:text-zinc-300"
            >
              {next.title} →
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
