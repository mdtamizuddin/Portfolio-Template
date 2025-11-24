import Link from "next/link";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Admin Dashboard</h1>
        <form action="/api/auth/logout" method="post">
          <button className="rounded-md border px-3 py-1 text-sm">Logout</button>
        </form>
      </div>
      <nav className="mb-6 flex gap-4 text-sm">
        <Link href="/admin">Overview</Link>
        <Link href="/admin/projects">Projects</Link>
        <Link href="/admin/posts">Posts</Link>
        <Link href="/admin/settings">Settings</Link>
      </nav>
      {children}
    </div>
  );
}


