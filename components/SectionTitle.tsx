import type { ReactNode } from "react";

type SectionTitleProps = {
  title: string;
  subtitle?: string | ReactNode;
  className?: string;
};

export default function SectionTitle({ title, subtitle, className = "" }: SectionTitleProps) {
  return (
    <div className={`mb-8 text-center sm:text-left ${className}`}>
      <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
        {title}
      </h2>
      {subtitle ? (
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">{subtitle}</p>
      ) : null}
    </div>
  );
}


