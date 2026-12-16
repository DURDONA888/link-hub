"use client";

import { useState } from "react";
import { Check, Copy, ExternalLink } from "lucide-react";
import type { LinkItem } from "@/data/links";
import { LinkIcon } from "./IconMapper";

interface LinkCardProps {
  link: LinkItem;
  onCopy: (url: string, title: string) => void;
}

export function LinkCard({ link, onCopy }: LinkCardProps) {
  const [copied, setCopied] = useState(false);

  const isExternal =
    link.url.startsWith("http://") || link.url.startsWith("https://");

  const handleCopyClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      await navigator.clipboard.writeText(link.url);
      setCopied(true);
      onCopy(link.url, link.title);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onCopy(link.url, link.title);
    }
  };

  return (
    <div
      className={`glass-card group relative flex items-center gap-2.5 rounded-2xl p-3 transition-all duration-200 hover:scale-[1.02] active:scale-[0.99] sm:gap-3 sm:p-3.5 ${
        link.featured
          ? "animate-pulse-soft border-sky-400/60 ring-1 ring-sky-400/30 dark:border-sky-400/40 dark:ring-sky-400/20"
          : ""
      }`}
    >
      {/* Asosiy bosiladigan link qismi */}
      <a
        href={link.url}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        className="flex min-w-0 flex-1 items-center gap-3 focus:outline-none sm:gap-3.5"
      >
        {/* Chap tomondagi shaffof shishasimon ikonka */}
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/40 bg-gradient-to-br from-sky-400/85 to-indigo-600/85 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_8px_20px_rgba(14,165,233,0.28)] backdrop-blur-md transition-transform duration-200 group-hover:scale-105 sm:h-11 sm:w-11">
          <LinkIcon name={link.icon} className="h-5 w-5" />
        </div>

        {/* Markaziy sarlavha va qisqa izoh */}
        <div className="min-w-0 flex-1 text-left">
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <span className="break-words text-sm font-semibold leading-snug text-slate-900 dark:text-white sm:text-[15px]">
              {link.title}
            </span>
            {link.featured && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-500/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:bg-sky-400/20 dark:text-sky-300">
                <span className="h-1.5 w-1.5 animate-ping rounded-full bg-sky-500 dark:bg-sky-300" />
                {link.badgeText ?? "Top"}
              </span>
            )}
          </div>
          <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-500 dark:text-slate-400 sm:text-xs">
            {link.description}
          </p>
        </div>

        <ExternalLink
          className="hidden h-4 w-4 shrink-0 text-slate-400 opacity-0 transition-opacity duration-200 group-hover:opacity-100 sm:block"
          aria-hidden="true"
        />
      </a>

      {/* O'ng tomonda havolani nusxalash tugmasi */}
      <button
        type="button"
        onClick={handleCopyClick}
        aria-label={`${link.title} havolasini nusxalash`}
        title="Havolani nusxalash"
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/70 bg-white/60 text-slate-600 transition-all duration-200 hover:scale-105 hover:border-sky-400/60 hover:bg-sky-50 hover:text-sky-600 active:scale-95 dark:border-white/10 dark:bg-white/5 dark:text-slate-300 dark:hover:border-sky-400/40 dark:hover:bg-sky-500/15 dark:hover:text-sky-300 sm:h-9 sm:w-9"
      >
        {copied ? (
          <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
        ) : (
          <Copy className="h-4 w-4" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
