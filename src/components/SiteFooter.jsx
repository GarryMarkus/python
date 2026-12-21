import { DAYS } from "@/data/curriculum";
import { GITHUB_REPO_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function SiteFooter() {
  const firstDay = DAYS[0];

  return (
    <footer className="site-footer">
      <div className="wavy-divider site-footer-divider">
        <span className="site-footer-motto">KEEP BUILDING.</span>
      </div>

      <nav className="site-footer-links" aria-label="Footer links">
        <Link href="/#tracks">Tracks</Link>
        {firstDay && (
          <>
            <span className="site-footer-dot" aria-hidden="true">·</span>
            <Link href={`/days/${firstDay.slug}/`}>Day 01</Link>
          </>
        )}
        <span className="site-footer-dot" aria-hidden="true">·</span>
        <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <span className="site-footer-dot" aria-hidden="true">·</span>
        <a href={assetUrl("/sitemap.xml")}>Sitemap</a>
        <span className="site-footer-dot" aria-hidden="true">·</span>
        <a href={assetUrl("/llms.txt")}>Index</a>
      </nav>
    </footer>
  );
}
