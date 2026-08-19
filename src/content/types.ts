import type { ComponentType, SVGProps } from "react";

export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface ArtistProfile {
  name: string;
  tagline: string;
  genre: string;
  location: string;
  photo: {
    src: string;
    alt: string;
  };
}

export interface PrimaryLink {
  id: string;
  label: string;
  description: string;
  href: string;
  icon: IconComponent;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: IconComponent;
}

export interface BookingInfo {
  label: string;
  /**
   * Direct booking email, when one has been publicly confirmed on an
   * official channel. Leave undefined rather than guessing — see
   * `contactUrl` for the verified fallback.
   */
  email?: string;
  /**
   * Verified official contact channel used until a public booking email
   * is confirmed. Currently: Bryson Gray's official site contact form.
   */
  contactUrl: string;
  contactUrlLabel: string;
}
