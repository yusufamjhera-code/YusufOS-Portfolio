import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";

export const dynamic = "force-static";

const SECTIONS = [
  "",
  "#identity",
  "#mission-control",
  "#research-lab",
  "#capabilities",
  "#knowledge-base",
  "#journey",
  "#contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return SECTIONS.map((section) => ({
    url: `${siteConfig.domain}/${section}`,
    lastModified: now,
    changeFrequency: section === "" ? "weekly" : "monthly",
    priority: section === "" ? 1 : 0.6,
  }));
}
