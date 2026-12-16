export type SocialPlatform =
  | "telegram"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "github"
  | "x"
  | "tiktok"
  | "phone"
  | "map-pin";

export type LinkIconName =
  | "globe"
  | "briefcase"
  | "code"
  | "youtube"
  | "send"
  | "book"
  | "mail"
  | "map-pin"
  | "sparkles"
  | "file-text"
  | "shopping-bag"
  | "video"
  | "music"
  | "phone";

export interface ProfileData {
  /** To'liq ism-familiya yoki brend nomi */
  name: string;
  /** Foydalanuvchi nomi (ixtiyoriy) */
  username: string;
  /** Tasdiqlanganlik belgisi (ko'k galochka) */
  verified: boolean;
  /** 2-3 qatorli qisqa bio */
  bio: string;
  /** Avatar rasmi manzili (public/ papkasidan yoki tashqi URL) */
  avatarUrl: string;
  /** Joylashuv yoki qisqa status */
  location?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  platform: SocialPlatform;
  url: string;
}

export interface LinkItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: LinkIconName;
  /** Muhim linklarni alohida ajratib ko'rsatish ("Top" yorlig'i va animatsiya bilan) */
  featured?: boolean;
  /** Agar featured: true bo'lsa, maxsus yorliq matni (standart: "Top") */
  badgeText?: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  siteUrl: string;
  ogImage: string;
}

export interface SiteConfig {
  profile: ProfileData;
  socials: SocialLink[];
  links: LinkItem[];
  seo: SeoConfig;
}

/**
 * MEGALINE Reklama Agentligi uchun barcha profil ma'lumotlari, ijtimoiy tarmoqlar va havolalar.
 * O'zingizga moslab istalgan maydonni bemalol o'zgartirishingiz mumkin.
 */
export const siteConfig: SiteConfig = {
  profile: {
    name: "MEGALINE",
    username: "@megalineuz",
    verified: true,
    bio: "Tashqi reklama va poligrafiya xizmatlari",
    avatarUrl: "/avatar.jpg",
    location: "Chilonzor, Lutfiy ko'chasi 4-proezd / 2",
  },

  socials: [
    {
      id: "instagram-main",
      name: "Instagram (@megalineuz)",
      platform: "instagram",
      url: "https://www.instagram.com/megalineuz",
    },
    {
      id: "telegram-contact",
      name: "Telegram murojaat",
      platform: "telegram",
      url: "https://t.me/Durdona_MegaLine",
    },
    {
      id: "phone-call",
      name: "Qo'ng'iroq qilish: +998 90 334-76-16",
      platform: "phone",
      url: "tel:+998903347616",
    },
    {
      id: "office-map",
      name: "Ofis manzili (Google Xarita)",
      platform: "map-pin",
      url: "https://maps.google.com/?q=41.29635261,69.20221138&z=18",
    },
  ],

  links: [
    {
      id: "phone-order",
      title: "Murojaat uchun: +998 (90) 334-76-16",
      description: "Tezkor buyurtma va maslahat uchun to'g'ridan-to'g'ri qo'ng'iroq qiling",
      url: "tel:+998903347616",
      icon: "phone",
      featured: true,
      badgeText: "Top",
    },
    {
      id: "telegram-manager",
      title: "Telegram orqali murojaat",
      description: "Menejer bilan tezkor bog'lanish (@Durdona_MegaLine)",
      url: "https://t.me/Durdona_MegaLine",
      icon: "send",
      featured: true,
      badgeText: "Top",
    },
    {
      id: "telegram-channel",
      title: "MEGALINE Telegram Kanali",
      description: "Tayyor loyihalar, narxlar va yangiliklar (@MegaLine_Reklama_Agentligi)",
      url: "https://t.me/MegaLine_Reklama_Agentligi",
      icon: "sparkles",
    },
    {
      id: "sms-contact",
      title: "SMS xabar qoldirish",
      description: "+998 (90) 334-76-16 raqamiga SMS xabar yuboring",
      url: "sms:+998903347616",
      icon: "mail",
    },
    {
      id: "instagram-products",
      title: "Instagram: Tovar va xizmatlar",
      description: "Tashqi reklama, Laytboks, Banner va Pauklar (@megalineuz)",
      url: "https://www.instagram.com/megalineuz",
      icon: "shopping-bag",
    },
    {
      id: "instagram-design",
      title: "Instagram: Dizayn xizmatlari",
      description: "Grafik dizayn, vizitka, katalog va bukletlar (@grafik_dizayn_xizmati)",
      url: "https://www.instagram.com/grafik_dizayn_xizmati",
      icon: "file-text",
    },
    {
      id: "google-maps",
      title: "Manzil: Chilonzor t., Lutfiy 4-proezd / 2",
      description: "Ofisimizga tashrif buyurish uchun Google Xarita orqali yo'nalish",
      url: "https://maps.google.com/?q=41.29635261,69.20221138&z=18",
      icon: "map-pin",
    },
  ],

  seo: {
    title: "MEGALINE — Tashqi Reklama va Poligrafiya",
    description:
      "Tashqi reklama va poligrafiya agentligi. Yevro Pauk, Laytboks & Bukva, Banner, Tablichka, Vizitka va Dizayner xizmatlari. Tel: +998 (90) 334-76-16",
    siteUrl: "https://megaline.taplink.ws",
    ogImage: "/og-image.svg",
  },
};
