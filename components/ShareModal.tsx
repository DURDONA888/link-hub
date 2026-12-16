"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Share2, X } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  pageUrl: string;
  profileName: string;
  onCopied: (message: string) => void;
}

export function ShareModal({
  isOpen,
  onClose,
  pageUrl,
  profileName,
  onCopied,
}: ShareModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopied(true);
      onCopied("Sahifa havolasi nusxalandi!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onCopied("Havolani nusxalab bo'lmadi");
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: profileName,
          text: `${profileName} — barcha havolalar bir sahifada`,
          url: pageUrl,
        });
      } catch {
        // Foydalanuvchi ulashishni bekor qilgan bo'lishi mumkin
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="share-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      {/* Xira orqa fon */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity"
      />

      {/* Modal oynasi */}
      <div className="glass-card relative z-10 w-full max-w-[calc(100vw-2rem)] rounded-3xl p-5 text-center shadow-2xl sm:max-w-sm sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Oynani yopish"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-900/5 text-slate-500 transition-colors hover:bg-slate-900/10 hover:text-slate-800 dark:bg-white/10 dark:text-slate-300 dark:hover:bg-white/20 dark:hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <h2
          id="share-modal-title"
          className="text-lg font-bold text-slate-900 dark:text-white"
        >
          Sahifani ulashish
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          QR-kodni skanerlang yoki sahifa havolasini nusxalang
        </p>

        {/* QR-kod kartasi */}
        <div className="mx-auto mt-5 inline-flex rounded-2xl bg-white p-4 shadow-md ring-1 ring-slate-200/80">
          <QRCodeSVG
            value={pageUrl}
            size={180}
            level="M"
            bgColor="#ffffff"
            fgColor="#0f172a"
          />
        </div>

        {/* Havola qatori */}
        <div className="mt-5 flex items-center gap-2 rounded-xl border border-slate-200/80 bg-white/70 px-3 py-2 text-left dark:border-white/10 dark:bg-white/5">
          <span className="min-w-0 flex-1 truncate text-xs font-medium text-slate-600 dark:text-slate-300">
            {pageUrl}
          </span>
        </div>

        {/* Harakat tugmalari */}
        <div className="mt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleCopyUrl}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-sky-500/25 transition-all duration-200 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                Nusxalandi!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Havolani nusxalash
              </>
            )}
          </button>

          {typeof navigator !== "undefined" && "share" in navigator && (
            <button
              type="button"
              onClick={handleNativeShare}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200/80 bg-white/60 px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-200 hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:bg-white/10"
            >
              <Share2 className="h-4 w-4" />
              Boshqa ilovalar orqali ulashish
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
