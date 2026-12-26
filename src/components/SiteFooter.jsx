import { GITHUB_REPO_URL } from "@/data/site";
import { BrandMark } from "@/components/CommandPalette";
import { SiteLink as Link } from "@/components/SiteLink";

export function SiteFooter() {
  return (
    <footer className="book-colophon">
      <div className="book-colophon-brand">
        <BrandMark />
        <span className="book-colophon-note">
          Keep building. Visual study notes for Python, DSA, SQL &amp; AI/ML.
        </span>
      </div>

      <nav className="book-colophon-links" aria-label="Footer links">
        <Link href="/#tracks">Curriculum</Link>
        <Link href="/#contents">Contents</Link>
        <Link href="/booklets/">Booklets</Link>
        <a
          href={`${GITHUB_REPO_URL}/tree/main/projects`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Scripts
        </a>
      </nav>
    </footer>
  );
}
