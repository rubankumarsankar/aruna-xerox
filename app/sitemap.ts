import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date(), changeFrequency: "weekly", priority: 1, images: [`${site.url}/assets/images/shop.png`] },
    { url: `${site.url}/llms.txt`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];
}
