"use client";

import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "framer-motion";
import { Moon, Sun } from "lucide-react";
import { useMounted } from "@/lib/use-mounted";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useMounted();

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle theme"}
      aria-pressed={mounted ? isDark : undefined}
      className="theme-toggle group relative inline-flex h-9 w-[4.25rem] shrink-0 touch-manipulation items-center overflow-hidden rounded-full border border-border px-1 transition-[border-color,box-shadow] duration-300 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span aria-hidden className="absolute inset-0 grid grid-cols-2 place-items-center px-2 text-muted-foreground/55">
        <Sun className="h-3.5 w-3.5 transition-colors duration-300 dark:text-muted-foreground/40" />
        <Moon className="h-3.5 w-3.5 transition-colors duration-300 dark:text-accent" />
      </span>
      <motion.span
        transition={{ type: "spring", stiffness: 520, damping: 34 }}
        className="theme-toggle-thumb relative z-10 flex h-7 w-7 translate-x-0 items-center justify-center rounded-full text-background dark:translate-x-8"
      >
        <AnimatePresence mode="wait" initial={false}>
          {mounted ? (
            <motion.span
              key={isDark ? "moon" : "sun"}
              initial={{ opacity: 0, rotate: -60, scale: 0.65 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 60, scale: 0.65 }}
              transition={{ duration: 0.18 }}
              className="flex items-center justify-center"
            >
              {isDark ? <Moon className="h-3.5 w-3.5" /> : <Sun className="h-3.5 w-3.5" />}
            </motion.span>
          ) : (
            <span className="h-3.5 w-3.5" />
          )}
        </AnimatePresence>
      </motion.span>
    </button>
  );
}
