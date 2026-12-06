import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";
import { universes } from "@/universes";

const SITE = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE }, ...universes.map((u) => ({ url: `${SITE}/${u.slug}` }))];
}
