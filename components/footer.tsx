import Link from "next/link";
import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import BlueskyIcon from "@/components/BlueskyIcon";
import { siteConfig, navLinks, socialLinks } from "@/lib/site";

const iconMap = {
  linkedin: FaLinkedin,
  bluesky: BlueskyIcon,
  email: FaEnvelope,
} as const;

export function Footer() {
  return (
    <footer className="mt-12 pt-8 border-t border-neutral-200 dark:border-neutral-800">      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
        {/* Brand */}
        <div>
          <Link href="/" className="text-lg font-bold text-inherit hover:text-colordanger transition-colors cursor-pointer">
            {siteConfig.name}
          </Link>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
            Support Engineer • Developer • Writer
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h4 className="text-sm font-semibold mb-3 text-neutral-400 uppercase tracking-wider">
            Navigation
          </h4>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-colordanger transition-colors cursor-pointer"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Social */}
        <div>
          <h4 className="text-sm font-semibold mb-3 text-neutral-400 uppercase tracking-wider">
            Connect
          </h4>
          <div className="flex gap-3">
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon];
              return (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.icon === "email" ? undefined : "_blank"}
                  rel={link.icon === "email" ? undefined : "noopener noreferrer"}
                  aria-label={link.label}
                  className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-colordanger hover:text-white transition-all duration-300 cursor-pointer"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="text-center py-4 border-t border-neutral-200 dark:border-neutral-800">
        <p className="text-xs text-neutral-400">
          © {new Date().getFullYear()}{" "}
          <Link href="/" className="hover:text-colordanger transition-colors cursor-pointer">
            {siteConfig.name}
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}