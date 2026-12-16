import { siteConfig } from "@/data/links";
import { LinkHubClient } from "@/components/LinkHubClient";

export default function HomePage() {
  return <LinkHubClient config={siteConfig} />;
}
