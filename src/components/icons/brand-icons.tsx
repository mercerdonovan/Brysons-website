import type { SVGProps } from "react";

/**
 * Hand-authored, monochrome brand marks (single `currentColor` fill/stroke)
 * so every icon adapts to theme automatically and stays visually
 * consistent at link-row scale. Not official trademark assets.
 */

export function SpotifyIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.7" />
      <path
        d="M6.9 9.9c3.4-.9 7-.55 9.8 1"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M7.3 13c2.85-.8 5.85-.5 8.3.9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M7.7 16c2.25-.6 4.7-.4 6.6.75"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

export function AppleMusicIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M15.53 3.6c.02 1.02-.4 1.99-1.02 2.7-.66.76-1.75 1.35-2.72 1.28a2.9 2.9 0 0 1-.03-.35c0-.98.48-1.94 1.08-2.62.66-.75 1.8-1.32 2.66-1.36.02.12.03.23.03.35Z"
        fill="currentColor"
      />
      <path
        d="M19.5 16.7c-.27.63-.6 1.23-1 1.8-.54.77-.98 1.31-1.32 1.6-.52.48-1.08.73-1.68.74-.43 0-.95-.12-1.55-.37-.6-.25-1.16-.37-1.66-.37-.53 0-1.1.12-1.72.37-.62.25-1.12.38-1.5.39-.57.03-1.14-.23-1.7-.76-.36-.32-.83-.88-1.39-1.68-.6-.85-1.1-1.85-1.49-2.98-.42-1.22-.63-2.4-.63-3.54 0-1.3.28-2.43.84-3.36a4.94 4.94 0 0 1 1.76-1.79c.72-.42 1.5-.64 2.34-.66.44 0 1.02.14 1.75.4.72.27 1.19.4 1.4.4.16 0 .68-.15 1.55-.46.83-.29 1.53-.4 2.1-.36 1.55.13 2.72.74 3.48 1.85-1.39.84-2.08 2.02-2.06 3.54.01 1.18.44 2.17 1.28 2.94.38.36.81.64 1.28.83-.1.3-.21.6-.34.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function YoutubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2.3" y="5.8" width="19.4" height="12.4" rx="3.8" stroke="currentColor" strokeWidth="1.7" />
      <path d="M10.3 9.4v5.2l4.6-2.6-4.6-2.6Z" fill="currentColor" />
    </svg>
  );
}

export function SoundCloudIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M8.2 17h9.4a3.1 3.1 0 0 0 .3-6.18 4.3 4.3 0 0 0-8.1-1.62A2.9 2.9 0 0 0 8.2 17Z"
        fill="currentColor"
      />
      <rect x="4.6" y="12.5" width="1.3" height="4.5" rx="0.6" fill="currentColor" />
      <rect x="6.6" y="11" width="1.3" height="6" rx="0.6" fill="currentColor" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.7" />
      <circle cx="17.1" cy="6.9" r="1.15" fill="currentColor" />
    </svg>
  );
}

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M14.2 3.5c.42 2.1 1.7 3.4 3.9 3.6v2.7c-1.4.05-2.7-.4-3.85-1.25v6.1a5.2 5.2 0 1 1-4.4-5.14v2.8a2.5 2.5 0 1 0 1.75 2.38V3.5h2.6Z"
        fill="currentColor"
        opacity="0.55"
        transform="translate(-0.5,-0.35)"
      />
      <path
        d="M14.2 3.5c.42 2.1 1.7 3.4 3.9 3.6v2.7c-1.4.05-2.7-.4-3.85-1.25v6.1a5.2 5.2 0 1 1-4.4-5.14v2.8a2.5 2.5 0 1 0 1.75 2.38V3.5h2.6Z"
        fill="currentColor"
        opacity="0.55"
        transform="translate(0.5,0.35)"
      />
      <path
        d="M14.2 3.5c.42 2.1 1.7 3.4 3.9 3.6v2.7c-1.4.05-2.7-.4-3.85-1.25v6.1a5.2 5.2 0 1 1-4.4-5.14v2.8a2.5 2.5 0 1 0 1.75 2.38V3.5h2.6Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function XIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M5 4.5 19 19.5M19 4.5 5 19.5"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z"
        fill="currentColor"
      />
    </svg>
  );
}
