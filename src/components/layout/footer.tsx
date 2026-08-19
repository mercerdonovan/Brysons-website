import { artist } from "@/content/site";

export function Footer() {
  return (
    <footer className="footer-signoff mt-9 pb-[max(2rem,env(safe-area-inset-bottom))] pt-2 text-center lg:mt-12">
      <div aria-hidden className="mx-auto mb-4 h-px w-20 bg-gradient-to-r from-transparent via-border-strong to-transparent" />
      <p className="text-xs leading-5 text-muted-foreground/70">
        © {new Date().getFullYear()} {artist.name}. All rights reserved.
      </p>
    </footer>
  );
}
