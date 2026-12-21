import { DAYS } from "@/data/curriculum";
import { GITHUB_REPO_URL } from "@/data/site";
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
            <Link href={`/days/${firstDay.slug}/`}>Start Day 01</Link>
          </>
        )}
        <span className="site-footer-dot" aria-hidden="true">·</span>
        <Link href="/booklets/">Chapter Index</Link>
        <span className="site-footer-dot" aria-hidden="true">·</span>
        <a
          href={`${GITHUB_REPO_URL}/tree/main/projects`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Practice Scripts
        </a>
      </nav>
    </footer>
  );
}
