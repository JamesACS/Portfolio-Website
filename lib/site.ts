// Centralized site configuration
export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "James Amey",
  title: "James Amey | Support Engineer, Developer, Writer",
  description:
    "Solving complex problems with technology, building delightful support experiences, and often writing about Star Trek.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jamesamey.com",
  email: "jamesamey2000@gmail.com",
  calendly: "https://calendly.com/jamesamey/30min",
  linkedin: "https://www.linkedin.com/in/james-r-a-amey/",
  bluesky: "https://bsky.app/profile/jamesamey.bsky.social",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Blog" },
] as const;

export const socialLinks = [
  { href: siteConfig.linkedin, label: "LinkedIn", icon: "linkedin" },
  { href: siteConfig.bluesky, label: "Bluesky", icon: "bluesky" },
  { href: `mailto:${siteConfig.email}`, label: "Email", icon: "email" },
] as const;