import Image from "next/image";
import Link from "next/link";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  cover: string;
};

export default function BlogCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md dark:border-zinc-800 dark:bg-zinc-950"
    >
      <div className="relative aspect-video w-full">
        <Image src={post.cover} alt={post.title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <time className="text-xs text-zinc-500 dark:text-zinc-400">{new Date(post.date).toDateString()}</time>
        <h3 className="mt-1 text-base font-semibold text-zinc-900 dark:text-zinc-100">{post.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-600 dark:text-zinc-400">{post.excerpt}</p>
      </div>
    </Link>
  );
}


