"use client";

import { motion, type Variants } from "framer-motion";
import { socialLinks } from "@/content/site";

const rowVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.045, delayChildren: 0.5 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.92 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.42, ease: [0.16, 1, 0.3, 1] },
  },
};

export function SocialRow() {
  return (
    <motion.nav
      aria-label="Social links"
      variants={rowVariants}
      initial="hidden"
      animate="show"
      className="social-row flex flex-wrap items-center justify-center gap-3"
    >
      {socialLinks.map((social) => {
        const Icon = social.icon;
        return (
          <motion.a
            key={social.id}
            variants={itemVariants}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label}: ${social.handle}`}
            title={`${social.label}: ${social.handle}`}
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="social-link group relative flex h-12 w-12 touch-manipulation items-center justify-center overflow-hidden rounded-full border border-border text-foreground transition-[border-color,color,box-shadow] duration-300 hover:border-accent/45 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <Icon className="relative z-10 h-5 w-5 transition-transform duration-300 group-hover:scale-110" />
          </motion.a>
        );
      })}
    </motion.nav>
  );
}
