import Image from "next/image";
import { BadgeCheck, MapPin } from "lucide-react";
import type { ProfileData } from "@/data/links";

interface ProfileHeaderProps {
  profile: ProfileData;
}

export function ProfileHeader({ profile }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* Yengil animatsiyali hoshiyali yumaloq avatar */}
      <div className="relative mb-3.5 sm:mb-4">
        <div
          aria-hidden="true"
          className="animate-spin-slow absolute -inset-1 rounded-full bg-gradient-to-tr from-sky-400 via-indigo-500 to-fuchsia-500 opacity-80 blur-[2px]"
        />
        <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-white/80 bg-slate-200 shadow-xl dark:border-slate-900 dark:bg-slate-800 sm:h-24 sm:w-24">
          <Image
            src={profile.avatarUrl}
            alt={profile.name}
            fill
            sizes="(max-width: 640px) 80px, 96px"
            priority
            className="object-cover"
          />
        </div>
      </div>

      {/* Ism-familiya va tasdiqlanganlik belgisi */}
      <div className="flex items-center justify-center gap-1.5">
        <h1 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
          {profile.name}
        </h1>
        {profile.verified && (
          <span
            title="Tasdiqlangan profil"
            aria-label="Tasdiqlangan profil"
            className="inline-flex items-center justify-center text-sky-500"
          >
            <BadgeCheck className="h-5 w-5 fill-sky-500 text-white dark:text-slate-950" />
          </span>
        )}
      </div>

      {/* Username va joylashuv */}
      <div className="mt-1 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:text-xs">
        <span>{profile.username}</span>
        {profile.location && (
          <>
            <span aria-hidden="true" className="hidden sm:inline">
              •
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-sky-500" aria-hidden="true" />
              <span>{profile.location}</span>
            </span>
          </>
        )}
      </div>

      {/* Qisqa bio */}
      <p className="mt-2.5 max-w-sm text-xs leading-relaxed text-slate-600 dark:text-slate-300 sm:mt-3 sm:text-sm">
        {profile.bio}
      </p>
    </header>
  );
}
