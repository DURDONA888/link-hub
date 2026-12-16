import {
  BookOpen,
  Briefcase,
  Code2,
  FileText,
  Github,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Music,
  Music2,
  Phone,
  Send,
  ShoppingBag,
  Sparkles,
  Twitter,
  Video,
  Youtube,
  type LucideProps,
} from "lucide-react";
import type { LinkIconName, SocialPlatform } from "@/data/links";

const linkIconMap: Record<LinkIconName, React.ComponentType<LucideProps>> = {
  globe: Globe,
  briefcase: Briefcase,
  code: Code2,
  youtube: Youtube,
  send: Send,
  book: BookOpen,
  mail: Mail,
  "map-pin": MapPin,
  sparkles: Sparkles,
  "file-text": FileText,
  "shopping-bag": ShoppingBag,
  video: Video,
  music: Music,
  phone: Phone,
};

const socialIconMap: Record<SocialPlatform, React.ComponentType<LucideProps>> = {
  telegram: Send,
  instagram: Instagram,
  youtube: Youtube,
  linkedin: Linkedin,
  github: Github,
  x: Twitter,
  tiktok: Music2,
  phone: Phone,
  "map-pin": MapPin,
};

export function LinkIcon({
  name,
  className = "h-5 w-5",
}: {
  name: LinkIconName;
  className?: string;
}) {
  const Icon = linkIconMap[name] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}

export function SocialIcon({
  platform,
  className = "h-5 w-5",
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  const Icon = socialIconMap[platform] ?? Globe;
  return <Icon className={className} aria-hidden="true" />;
}
