import { brandPalettes } from "./brand-palettes";

export const siteConfig = {
  name: "NetTools Cloud",
  tagline: "Free Windows tools. Built for your desktop.",
  description:
    "Download free Windows apps for network visibility, diagnostics, secure storage, encrypted chat, and unit conversion. Every app and the complete NetTools Bundle are free to download.",
  logo: {
    src: "/images/brand/nettools-logo.png",
    alt: "NetTools Cloud logo",
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://nettools.cloud").replace(
    /\/$/,
    "",
  ),
  supportEmail: process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "Admin@nettools.cloud",
  currency: "USD",
  navItems: [
    { href: "/", label: "Home" },
    { href: "/products", label: "Apps" },
    { href: "/ecosystem", label: "Ecosystem" },
    { href: "/about", label: "About" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
};

export const ecosystemLinks = [
  {
    title: "NetTools Cloud",
    role: "Learn",
    href: siteConfig.url,
    palette: brandPalettes.nettools,
    logo: {
      src: "/images/brand/nettools-logo.png",
      alt: "NetTools Cloud logo",
    },
    description: "Local-first software, network tools, manuals, and free downloads.",
  },
  {
    title: "WireTuna",
    role: "Monitor",
    href: "https://wiretuna.tech",
    palette: brandPalettes.wiretuna,
    logo: {
      src: "/images/brand/wiretuna-logo.png",
      alt: "WireTuna logo",
    },
    description: "Windows packet visibility with app-first network context.",
  },
  {
    title: "Network Decode Docs",
    role: "Defend",
    href: "https://network-decode.com/docs",
    palette: brandPalettes.honeymesh,
    logo: {
      src: "/images/brand/honeymesh-logo.png",
      alt: "HoneyMesh logo",
    },
    description: "HoneyMesh security, privacy, and architecture documentation.",
  },
  {
    title: "Denshi Goshin Jutsu",
    role: "Research",
    href: "https://denshi-goshin-jutsu.com",
    palette: null,
    logo: null,
    description: "Security research and defensive engineering notes.",
  },
] as const;

export function absoluteUrl(path = "/") {
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }

  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
