import Image from "next/image";
import Button from "@/components/Button";
import SectionTitle from "@/components/SectionTitle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "Learn more about Tamiz: skills, experience, and education.",
};

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16">
      <SectionTitle title="About Me" subtitle="Who I am and what I do" />
      <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-3">
        <div className="relative aspect-square overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <Image src="/window.svg" alt="Developer" fill className="object-contain p-8 dark:invert" />
        </div>
        <div className="sm:col-span-2">
          <p className="text-zinc-700 dark:text-zinc-300">
            I’m a full‑stack web developer passionate about building performant, accessible, and delightful user experiences. I focus on Next.js, TypeScript, and scalable UI systems.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Skills</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-zinc-700 dark:text-zinc-300">
                <li>Next.js, React, TypeScript</li>
                <li>Tailwind CSS, Component Design</li>
                <li>REST APIs, SSR/SSG</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Experience</h3>
              <ul className="mt-2 space-y-1 text-zinc-700 dark:text-zinc-300">
                <li>3+ years building web applications</li>
                <li>Open-source contributor</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Education</h3>
              <p className="mt-2 text-zinc-700 dark:text-zinc-300">B.Sc. in Computer Science</p>
            </div>
          </div>
          <div className="mt-8">
            <Button href="/cv.pdf" variant="secondary">Download CV</Button>
          </div>
        </div>
      </div>
    </div>
  );
}


