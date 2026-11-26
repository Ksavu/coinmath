import type { MetadataRoute } from "next";
import { COINS, SITE_URL } from "@/lib/coins";
import { TOOLS } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE_URL, lastModified: now, priority: 1 },
    ...TOOLS.filter((t) => t.live).map((t) => ({ url: SITE_URL + t.href, lastModified: now, priority: 0.9 })),
    ...["profit-calculator", "dca-calculator", "liquidation-calculator"].flatMap((tool) =>
      COINS.map((c) => ({ url: `${SITE_URL}/${tool}/${c.slug}`, lastModified: now, priority: 0.7 }))
    ),
  ];
}
