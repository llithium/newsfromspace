import type { MetadataRoute } from "next";
import { siteURL } from "@/lib/variables";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/articles",
    "/blogs",
    "/launches",
    "/launches/past",
    "/mission-control",
    "/privacy",
    "/terms",
  ];
  const legalRoutes = new Set(["/privacy", "/terms"]);

  return routes.map((route) => ({
    url: `${siteURL}${route}`,
    changeFrequency:
      route === "" ? "hourly" : legalRoutes.has(route) ? "yearly" : "daily",
    priority: route === "" ? 1 : legalRoutes.has(route) ? 0.3 : 0.8,
  }));
}
