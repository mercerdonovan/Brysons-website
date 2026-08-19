"use client";

import { motion, type Variants } from "framer-motion";
import { primaryLinks } from "@/content/site";
import { LinkCard } from "./link-card";

const listVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.2 },
  },
};

export function LinkList() {
  return (
    <motion.nav
      aria-label="Primary links"
      variants={listVariants}
      initial="hidden"
      animate="show"
      className="flex w-full flex-col gap-3"
    >
      {primaryLinks.map((link) => (
        <LinkCard key={link.id} link={link} />
      ))}
    </motion.nav>
  );
}
