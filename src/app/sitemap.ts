import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: "", priority: 1 },
    { path: "/solutions", priority: 0.9 },
    { path: "/how-we-work", priority: 0.9 },
    { path: "/products", priority: 0.9 },
    { path: "/products/export-os", priority: 0.8 },
    { path: "/products/maya", priority: 0.8 },
    { path: "/industries", priority: 0.8 },
    { path: "/about", priority: 0.7 },
    { path: "/contact", priority: 0.9 },
  ];

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: route.priority,
  }));
}
