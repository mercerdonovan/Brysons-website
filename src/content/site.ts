import {
  AppleMusicIcon,
  FacebookIcon,
  InstagramIcon,
  SoundCloudIcon,
  SpotifyIcon,
  TikTokIcon,
  XIcon,
  YoutubeIcon,
} from "@/components/icons/brand-icons";
import { Calendar, Globe } from "lucide-react";
import type { ArtistProfile, BookingInfo, PrimaryLink, SocialLink } from "./types";

/**
 * Centralized, typed source of truth for Bryson Gray's public site.
 *
 * Researched from his own official channels (his official Instagram-linked
 * bio page, official website, Spotify, and Apple Music) so it can be
 * updated in one place as links, releases, or contact info change.
 */

export const artist: ArtistProfile = {
  name: "Bryson Gray",
  tagline: "Music artist for Yeshua.",
  genre: "Christian Hip-Hop",
  location: "Murfreesboro, TN",
  photo: {
    src: "/images/bryson-gray-portrait.jpg",
    alt: "Portrait of Bryson Gray",
  },
};

export const primaryLinks: PrimaryLink[] = [
  {
    id: "spotify",
    label: "Spotify",
    description: "Stream the latest",
    href: "https://open.spotify.com/artist/66pGC6EHiiLr7Ce6twM5bk",
    icon: SpotifyIcon,
  },
  {
    id: "apple-music",
    label: "Apple Music",
    description: "Listen & add to library",
    href: "https://music.apple.com/us/artist/bryson-gray/1105657806",
    icon: AppleMusicIcon,
  },
  {
    id: "website",
    label: "Official Store",
    description: "Merch, music & more",
    href: "https://www.brysongraymusic.com",
    icon: Globe,
  },
  {
    id: "youtube",
    label: "YouTube",
    description: "Videos & visuals",
    href: "https://www.youtube.com/@BrysonGrayMusic",
    icon: YoutubeIcon,
  },
  {
    id: "soundcloud",
    label: "SoundCloud",
    description: "Tracks & freestyles",
    href: "https://soundcloud.com/realbrysongray",
    icon: SoundCloudIcon,
  },
  {
    id: "tour",
    label: "Tour Dates",
    description: "Flipping Tables Tour",
    href: "https://www.brysongraymusic.com/pages/concerts",
    icon: Calendar,
  },
];

export const socialLinks: SocialLink[] = [
  {
    id: "instagram",
    label: "Instagram",
    handle: "@brysoncreates",
    href: "https://www.instagram.com/brysoncreates/",
    icon: InstagramIcon,
  },
  {
    id: "tiktok",
    label: "TikTok",
    handle: "@brysoncreates",
    href: "https://www.tiktok.com/@brysoncreates",
    icon: TikTokIcon,
  },
  {
    id: "x",
    label: "X",
    handle: "@RealBrysonGray",
    href: "https://x.com/RealBrysonGray",
    icon: XIcon,
  },
  {
    id: "facebook",
    label: "Facebook",
    handle: "Bryson Gray",
    href: "https://www.facebook.com/BrysonGrayOfficial/",
    icon: FacebookIcon,
  },
];

export const booking: BookingInfo = {
  label: "Booking & Press Inquiries",
  // No public booking email is listed on any official Bryson Gray channel
  // (official site, Instagram, official link page) as of this research.
  // Add it here the moment it's confirmed — the UI will switch to a
  // direct mailto: link automatically.
  email: undefined,
  contactUrl: "https://www.brysongraymusic.com/pages/contact",
  contactUrlLabel: "Contact via official site",
};
