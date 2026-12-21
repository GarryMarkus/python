import { DAYS, TRACKS } from "@/data/curriculum";
import { GITHUB_REPO_URL } from "@/data/site";
import { assetUrl } from "@/lib/assets";
import { SiteLink as Link } from "@/components/SiteLink";

export function SiteFooter() {
  const firstDay = DAYS[0];

  return (
    <footer className="site-footer">
      <div className="site-footer-top">
        <div className="site-footer-identity">
          <Link className="site-footer-brand" href="/">
            <svg className="site-footer-mark" viewBox="0 0 32 32" aria-hidden="true">
              <polyline
                points="6.5 9.5 14.5 16 6.5 22.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <line
                x1="16.5"
                y1="22.5"
                x2="25.5"
                y2="22.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span>python</span>
          </Link>
          <span className="site-footer-tagline"># small steps, shipped daily</span>
        </div>

        <nav className="site-footer-links" aria-label="Footer links">
          <Link href="/#tracks">Tracks</Link>
          {firstDay && (
            <Link href={`/days/${firstDay.slug}/`}>Start D01</Link>
          )}
          <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={assetUrl("/sitemap.xml")}>Sitemap</a>
          <a href={assetUrl("/llms.txt")}>Index</a>
        </nav>
      </div>

      <div className="site-footer-bottom">
        <span>
          {TRACKS.length} tracks · {DAYS.length} lessons · python.garrymarkus.xyz
        </span>
        <span className="site-footer-shortcut">
          Press <span className="kbd">Ctrl+K</span> to jump
        </span>
      </div>
    </footer>
  );
}
