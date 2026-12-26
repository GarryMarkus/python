export const SITE_URL = "https://python.garrymarkus.xyz";

export const GITHUB_REPO_URL =
  "https://github.com/GarryMarkus/python";

export const OG_IMAGE_URL = `${SITE_URL}/images/og-cover.png`;

export function pageMetadata(path, title, description) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "python-garrymarkus",
      url,
      title,
      description,
      images: [{ url: OG_IMAGE_URL, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE_URL],
    },
  };
}
