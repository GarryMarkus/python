export const SITE_URL = "https://python.garrymarkus.xyz";

export const GITHUB_REPO_URL =
  "https://github.com/GarryMarkus/python";

export function pageMetadata(path, title, description) {
  const url = `${SITE_URL}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: "python-garrymarkus", url, title, description },
  };
}
