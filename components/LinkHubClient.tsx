"use client";

import { useEffect, useRef, useState } from "react";
import { Share2 } from "lucide-react";
import type { SiteConfig } from "@/data/links";
import { ProfileHeader } from "./ProfileHeader";
import { SocialBar } from "./SocialBar";
import { LinkCard } from "./LinkCard";
import { ThemeToggle } from "./ThemeToggle";
import { ShareModal } from "./ShareModal";
import { Toast } from "./Toast";

interface LinkHubClientProps {
  config: SiteConfig;
}

export function LinkHubClient({ config }: LinkHubClientProps) {
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [pageUrl, setPageUrl] = useState(config.seo.siteUrl);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageUrl(window.location.href);
    }
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleLinkCopy = (_url: string, title: string) => {
    showToast(`"${title}" havolasi nusxalandi!`);
  };

  return (
    <div className="relative flex min-h-screen flex-col justify-start overflow-x-hidden px-3.5 py-5 sm:justify-center sm:px-6 sm:py-10">
      {/* Orqa fon uchun yorqinroq Glassmorphism gradient doiralari */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-blob absolute -left-24 -top-20 h-96 w-96 rounded-full bg-sky-400/40 blur-3xl dark:bg-sky-500/30" />
        <div className="animate-blob-delayed absolute -right-24 top-1/4 h-[26rem] w-[26rem] rounded-full bg-indigo-400/35 blur-3xl dark:bg-indigo-500/30" />
        <div className="animate-blob absolute -bottom-16 left-1/4 h-96 w-96 rounded-full bg-fuchsia-400/30 blur-3xl dark:bg-fuchsia-500/25" />
        <div className="animate-blob-delayed absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300/20 blur-3xl dark:bg-amber-500/15" />
      </div>

      {/* Asosiy markazlashtirilgan konteyner (kompyuterda max-width: 480px) */}
      <main className="mx-auto w-full max-w-[480px]">
        {/* Yuqori boshqaruv paneli: Mavzu almashgich va Ulashish tugmasi */}
        <div className="mb-6 flex items-center justify-between">
          <ThemeToggle />

          <button
            type="button"
            onClick={() => setIsShareOpen(true)}
            aria-label="Sahifani ulashish"
            className="glass-pill inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-semibold text-slate-700 transition-all duration-200 hover:scale-105 hover:brightness-105 active:scale-95 dark:text-slate-100"
          >
            <Share2 className="h-4 w-4 text-sky-500" aria-hidden="true" />
            <span>Ulashish</span>
          </button>
        </div>

        {/* Profil va ijtimoiy tarmoqlar uchun shaffof Glassmorphism karta */}
        <section className="glass-card rounded-3xl px-5 py-6">
          <ProfileHeader profile={config.profile} />
          <SocialBar socials={config.socials} />
        </section>

        {/* Asosiy link kartochkalari */}
        <section
          aria-label="Asosiy havolalar"
          className="mt-7 flex flex-col gap-3.5"
        >
          {config.links.map((link) => (
            <LinkCard key={link.id} link={link} onCopy={handleLinkCopy} />
          ))}
        </section>

        {/* Pastki qism (Footer) */}
        <footer className="mt-10 pb-4 text-center text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {config.profile.name}. Barcha
            huquqlar himoyalangan.
          </p>
        </footer>
      </main>

      {/* Ulashish (QR-kod) modali */}
      <ShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        pageUrl={pageUrl}
        profileName={config.profile.name}
        onCopied={showToast}
      />

      {/* Nusxalanganlik haqida xabar (Toast) */}
      <Toast message={toastMessage} />
    </div>
  );
}
