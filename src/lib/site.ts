/**
 * Canonical site URL, used for metadata, sitemap, robots and JSON-LD.
 * Override with NEXT_PUBLIC_SITE_URL (e.g. for a preview domain).
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.shekhar.site").replace(/\/$/, "");
