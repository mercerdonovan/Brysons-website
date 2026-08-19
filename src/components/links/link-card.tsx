"use client";

import { motion, type Variants } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { PrimaryLink } from "@/content/types";

export const linkItemVariants: Variants = {
  hidden: { opacity: 0, y: 16, scale: 0.982, filter: "blur(7px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export function LinkCard({ link }: { link: PrimaryLink }) {
  const Icon = link.icon;

  return (
    <motion.a
      variants={linkItemVariants}
      href={link.href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: "spring", stiffness: 400, damping: 28 }}
      className="premium-link group relative flex min-h-[78px] touch-manipulation items-center gap-4 overflow-hidden rounded-lg border border-border px-4 py-3.5 transition-[border-color,box-shadow] duration-300 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:min-h-[82px] sm:px-5 sm:py-4"
    >
      <span aria-hidden className="link-accent-edge absolute inset-y-3 left-0 w-px rounded-full" />

      <span className="link-icon-shell relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-surface-elevated text-foreground transition-[border-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-accent/40 group-hover:text-accent">
        <Icon className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-105" />
      </span>

      <span className="min-w-0 flex-1 text-left">
        <span className="block truncate text-[15px] font-semibold leading-5 text-foreground sm:text-base">
          {link.label}
        </span>
        <span className="mt-0.5 block truncate text-xs leading-4 text-muted-foreground">
          {link.description}
        </span>
      </span>

      <span className="link-arrow-shell flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-accent-soft group-hover:text-accent">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  );
}
