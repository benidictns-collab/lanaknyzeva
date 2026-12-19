import type { MetadataRoute } from "next";
import { searchServices, siteUrl } from "@/lib/site/search";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/` },
    { url: `${siteUrl}/kadaver-tbilisi` },
    ...searchServices.map(({ slug }) => ({ url: `${siteUrl}/uslugi/${slug}` })),
  ];
}
