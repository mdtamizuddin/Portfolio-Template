import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-zinc-200 py-10 dark:border-zinc-800">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          © {new Date().getFullYear()} Code With Tamiz. All rights reserved.
        </p>
        <div className="flex items-center gap-4 text-sm">
          <Link className="hover:underline" href="https://github.com/" target="_blank" rel="noreferrer">
            GitHub
          </Link>
          <Link className="hover:underline" href="https://www.linkedin.com/" target="_blank" rel="noreferrer">
            LinkedIn
          </Link>
          <Link className="hover:underline" href="mailto:hello@example.com">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}


