import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://papercrate.app";
  const lastModified = new Date();
  return [
    { url: `${base}/`, lastModified },
    { url: `${base}/privacy`, lastModified },
    { url: `${base}/support`, lastModified },
  ];
}

