"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { artist } from "@/content/site";

const heroVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(10px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] },
  },
};

const portraitVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.94, rotate: -1.5 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotate: 0,
    transition: { duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] },
  },
};

export function ProfileHero() {
  return (
    <motion.div
      variants={heroVariants}
      initial="hidden"
      animate="show"
      className="flex w-full flex-col items-center text-center lg:items-start lg:text-left"
    >
      <div className="portrait-stage relative">
        <div aria-hidden className="portrait-halo absolute inset-[-28%] -z-10 blur-3xl" />
        <div aria-hidden className="portrait-plate absolute inset-x-[-18%] bottom-[-9%] -z-10 h-14 rounded-full blur-2xl sm:h-16 lg:h-20" />
        <motion.div
          variants={portraitVariants}
          className="portrait-frame relative rounded-[1.65rem] p-px sm:rounded-[1.85rem] lg:rounded-[2.2rem]"
        >
          <div className="artist-portrait relative h-[170px] w-[136px] overflow-hidden rounded-[1.6rem] bg-surface sm:h-[196px] sm:w-[158px] sm:rounded-[1.8rem] lg:h-[286px] lg:w-[230px] lg:rounded-[2.15rem]">
            <Image
              src={artist.photo.src}
              alt={artist.photo.alt}
              fill
              priority
              sizes="(min-width: 1024px) 230px, (min-width: 640px) 158px, 136px"
              className="object-cover object-[50%_26%] contrast-[1.04] saturate-[0.9]"
            />
            <span
              aria-hidden
              className="absolute inset-x-4 top-4 h-px bg-gradient-to-r from-transparent via-white/55 to-transparent opacity-80"
            />
          </div>
        </motion.div>
      </div>

      <div aria-hidden className="hero-mark mt-5 font-mono text-[10px] font-semibold uppercase leading-none text-accent sm:mt-6 lg:mt-8">
        BG
      </div>

      <h1 className="hero-name mt-2 text-[2.25rem] font-semibold leading-none tracking-normal text-foreground sm:text-[2.8rem] lg:text-[4.4rem]">
        {artist.name}
      </h1>

      <p className="mt-3 max-w-[18rem] text-sm leading-6 text-muted-foreground sm:max-w-sm sm:text-base lg:max-w-[24rem] lg:text-[1.06rem] lg:leading-7">
        {artist.tagline}
      </p>

      <div className="artist-meta mt-4 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-[11px] font-medium uppercase leading-5 text-muted-foreground/80 lg:justify-start">
        <span>{artist.genre}</span>
        <span aria-hidden className="h-1 w-1 rounded-full bg-accent/60" />
        <span>{artist.location}</span>
      </div>
    </motion.div>
  );
}
