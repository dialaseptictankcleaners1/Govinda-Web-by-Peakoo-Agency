import type { MetadataRoute } from "next";
import { AREAS } from "@/data/business";

export const dynamic = "force-static";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://govindaseptictankcleaners.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/about/",
    "/services/",
    "/areas/",
    "/contact/",
    "/terms-and-conditions/",
    "/disclaimer/",
    "/privacy-policy/",
    "/sitemap/",
  ];

  const areaRoutes = AREAS.map((area) => `/areas/${area.slug}/`);

  return [...staticRoutes, ...areaRoutes].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/areas/") ? 0.85 : 0.75,
  }));
}
