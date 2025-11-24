import Image from "next/image";
import Link from "next/link";
import Button from "@/components/Button";
import SectionTitle from "@/components/SectionTitle";
import ProjectCard from "@/components/ProjectCard";
import BlogCard from "@/components/BlogCard";
// Dynamic data via API

export default async function Home() {
  const [projectsRes, postsRes, settingsRes] = await Promise.all([
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/projects`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/posts`, { cache: "no-store" }),
    fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ""}/api/settings`, { cache: "no-store" }),
  ]);
  const [projects, posts, settings] = await Promise.all([projectsRes.json(), postsRes.json(), settingsRes.json()]);
  const featured = projects.slice(0, 3);
  const latestPosts = posts.slice(0, 2);
  return (
    <div className="py-12 sm:py-16">
      {/* Hero / Introduction */}
      <section className="grid grid-cols-1 items-center gap-8 text-center sm:grid-cols-2 sm:text-left">
        <div className="order-2 sm:order-1">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200">
            <span>👋</span>
            <span>{settings?.hero?.title || "Hi, I’m Md Tamiz — Full Stack Web Developer"}</span>
          </div>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-5xl">
            {settings?.hero?.subtitle || "Building modern web apps with React, Next.js, and Node.js"}
          </h1>
          <p className="mt-4 max-w-xl text-base text-zinc-600 dark:text-zinc-400 sm:text-lg">
            {settings?.about?.bio || "I craft fast, accessible products with clean code and thoughtful UX."}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Button href="/portfolio">View My Work</Button>
            <Button href="/contact" variant="secondary">Hire Me</Button>
          </div>
        </div>
        <div className="order-1 flex justify-center sm:order-2">
          <div className="relative h-40 w-40 overflow-hidden rounded-full border-4 border-zinc-200 dark:border-zinc-800 sm:h-56 sm:w-56">
            <Image src={settings?.hero?.avatar || "/window.svg"} alt="Md Tamiz" fill className="object-contain p-6 dark:invert" />
          </div>
        </div>
      </section>

      {/* About / Bio */}
      <section className="mt-16">
        <SectionTitle title="About" subtitle="Background, experience, and focus" />
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <p className="max-w-3xl text-zinc-600 dark:text-zinc-400">{settings?.about?.bio || "I’m a full‑stack developer with experience delivering performant, accessible products."}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {settings?.about?.resumeUrl ? (
                <Button href={settings.about.resumeUrl} variant="secondary">Download Resume</Button>
              ) : null}
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Skills Summary</h3>
            <ul className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
              <li>Frontend: React, Next.js, Tailwind, TypeScript</li>
              <li>Backend: Node.js, REST APIs</li>
              <li>Database: PostgreSQL, MongoDB</li>
              <li>Tools: Git, Docker, Vercel</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills / Tech Stack */}
      <section className="mt-16">
        <SectionTitle title="Skills & Tech" subtitle="Tools I use daily" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {(settings?.skills || []).map((cat: any) => (
            <div key={cat.title} className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
              <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{cat.title}</h3>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {cat.items.map((s: any) => (
                  <div key={s.name} className="flex items-center gap-3">
                    <div className="relative h-6 w-6">
                      <Image src={s.icon} alt={s.name} fill className="object-contain dark:invert" />
                    </div>
                    <span className="text-sm text-zinc-800 dark:text-zinc-200">{s.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects */}
      <section className="mt-16">
        <SectionTitle
          title="Featured Projects"
          subtitle={
            <span>
              A few highlights — see more on the <Link className="underline" href="/portfolio">portfolio</Link> page.
            </span>
          }
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.slug} project={p as any} />
          ))}
        </div>
        <div className="mt-6 text-center sm:text-left">
          <Button href="/portfolio" variant="secondary">See all projects</Button>
        </div>
      </section>

      {/* Services */}
      <section className="mt-16">
        <SectionTitle title="Services" subtitle="What I can help with" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {(settings?.services || []).map((s: any) => (
            <div key={s.title} className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="text-2xl">{s.icon}</div>
              <h3 className="mt-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">{s.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials (Optional) */}
      <section className="mt-16">
        <SectionTitle title="What clients say" subtitle="A few kind words" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(settings?.testimonials || []).map((t: any) => (
            <div key={t.name} className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
              <p className="text-zinc-800 dark:text-zinc-200">“{t.quote}”</p>
              <p className="mt-3 text-sm text-zinc-600 dark:text-zinc-400">{t.name}{t.role ? ` — ${t.role}` : ""}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Blog Preview */}
      <section className="mt-16">
        <SectionTitle
          title="From the Blog"
          subtitle={
            <span>
              Latest posts — read more on the <Link className="underline" href="/blog">blog</Link> page.
            </span>
          }
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {latestPosts.map((p) => (
            <BlogCard key={p.slug} post={p as any} />
          ))}
        </div>
      </section>

      {/* Contact */}
      <section className="mt-16">
        <SectionTitle title="Contact" subtitle="Let’s build something together" />
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="max-w-2xl text-zinc-600 dark:text-zinc-400">{settings?.contact?.location || "Based in Dhaka, Bangladesh. Available for freelance and full‑time opportunities."}</p>
          <div className="flex gap-3">
            <Button href="/contact">Contact Form</Button>
            <Button href="https://github.com/" variant="secondary">GitHub</Button>
            <Button href="https://www.linkedin.com/" variant="secondary">LinkedIn</Button>
          </div>
        </div>
      </section>
    </div>
  );
}
