import type { SocialLink } from "@/data/links";
import { SocialIcon } from "./IconMapper";

interface SocialBarProps {
  socials: SocialLink[];
}

export function SocialBar({ socials }: SocialBarProps) {
  if (!socials.length) return null;

  return (
    <nav
      aria-label="Ijtimoiy tarmoqlar"
      className="mt-5 flex flex-wrap items-center justify-center gap-2.5"
    >
      {socials.map((social) => (
        <a
          key={social.id}
          href={social.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={social.name}
          title={social.name}
          className="glass-pill flex h-11 w-11 items-center justify-center rounded-2xl text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:scale-110 hover:border-sky-400/60 hover:text-sky-600 hover:shadow-md active:scale-95 dark:text-slate-200 dark:hover:border-sky-400/40 dark:hover:text-sky-400"
        >
          <SocialIcon platform={social.platform} className="h-5 w-5" />
        </a>
      ))}
    </nav>
  );
}
