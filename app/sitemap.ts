import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/how-it-works", "/about", "/faq", "/contact", "/free-ebook", "/privacy", "/terms", "/refund-policy", "/delivery-policy"];
  return pages.map((p) => ({ url: SITE.url + p, lastModified: new Date(), changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
}
