"use client";

import { useTheme } from 'next-themes';

export default function ThemeToggle() {


  const { theme, setTheme } = useTheme();


  const toggle = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
  };

  return (
    <button
      aria-label="Toggle dark mode"
      onClick={toggle}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-zinc-200 bg-white text-zinc-700 shadow-sm transition hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
    >
      {theme === "dark" ? (
        <span>🌙</span>
      ) : (
        <span>☀️</span>
      )}
    </button>
  );
}


