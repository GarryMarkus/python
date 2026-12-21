import { DAYS, TRACKS } from "@/data/curriculum";
import { GITHUB_REPO_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <span className="site-footer-note">
        # {TRACKS.length} tracks · {DAYS.length} lessons · small steps daily
      </span>

      <nav className="site-footer-links" aria-label="Footer links">
        <Link href="/#tracks">Tracks</Link>
        <span aria-hidden="true">/</span>
        <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span aria-hidden="true">/</span>
        <a href={assetUrl("/llms.txt")}>Index</a>
      </nav>
    </footer>
  );
}
