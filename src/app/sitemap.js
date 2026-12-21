import { SITE_URL } from "@/data/site";
import { DAYS, TRACKS } from "@/data/curriculum";

export const dynamic = "force-static";

export default function sitemap() {
  const trackEntries = TRACKS.map((track) => ({
    url: `${SITE_URL}/tracks/${track.id}/`,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const dayEntries = DAYS.map((day) => ({
    url: `${SITE_URL}/days/${day.slug}/`,
    changeFrequency: "weekly",
    priority: 0.9,
  }));

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/booklets/`,
      changeFrequency: "weekly",
      priority: 0.85,
    },
    ...trackEntries,
    ...dayEntries,
  ];
}
