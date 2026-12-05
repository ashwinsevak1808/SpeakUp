import type { MetadataRoute } from "next";
import { SITE } from "@/lib/data";

/**
 * Served at /robots.txt. Public pages are open to search engines; the student app, admin,
 * sign-in callbacks, password pages and the API stay out of search results.
 * (Prefixes without a trailing slash also cover the page itself, e.g. "/learn" and "/learn/path".)
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/learn", "/admin", "/auth/", "/reset-password", "/forgot-password"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
