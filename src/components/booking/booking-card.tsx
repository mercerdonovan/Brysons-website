"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";
import { booking } from "@/content/site";

export function BookingCard() {
  const hasEmail = Boolean(booking.email);
  const href = hasEmail ? `mailto:${booking.email}` : booking.contactUrl;
  const subtext = hasEmail ? booking.email : booking.contactUrlLabel;

  return (
    <motion.a
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
      href={href}
      target={hasEmail ? undefined : "_blank"}
      rel={hasEmail ? undefined : "noopener noreferrer"}
      whileHover={{ y: -3, scale: 1.005 }}
      whileTap={{ scale: 0.985 }}
      className="booking-card group relative flex min-h-[84px] w-full touch-manipulation items-center gap-4 overflow-hidden rounded-lg border border-border px-4 py-4 transition-[border-color,box-shadow] duration-300 hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:px-5"
    >
      <span
        aria-hidden
        className="booking-top-line pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-80"
      />
      <span className="booking-icon-shell relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-md border border-accent/30 bg-accent-soft text-accent transition-transform duration-300 group-hover:-translate-y-0.5">
        <Mail className="relative z-10 h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1 text-left">
        <span className="block text-[15px] font-semibold leading-5 text-foreground sm:text-base">
          {booking.label}
        </span>
        <span className="mt-0.5 block truncate text-xs leading-4 text-muted-foreground">{subtext}</span>
      </span>
      <span className="link-arrow-shell flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:bg-accent-soft group-hover:text-accent">
        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </motion.a>
  );
}
