
import type { MetadataRoute } from "next";

const BASE_URL = "https://eventdesign.com.co";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    {
      url: `${BASE_URL}/`,
      priority: 1.0,
      changeFrequency: "weekly" as const,
    },
    {
      url: `${BASE_URL}/eventos-corporativos`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/experiencias-gastronomicas`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/experiencias-de-cafe`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/event-wedding`,
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    {
      url: `${BASE_URL}/cotizar-evento`,
      priority: 0.8,
      changeFrequency: "monthly" as const,
    },
  ];

  return routes.map((route) => ({
    ...route,
    lastModified: new Date(),
  }));
}
