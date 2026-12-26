"use client";

import { usePathname } from "next/navigation";
import { GITHUB_REPO_URL } from "@/data/site";
import { BrandMark } from "@/components/CommandPalette";
import { EditorialTopbar } from "@/components/EditorialTopbar";
import { SiteLink as Link } from "@/components/SiteLink";

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const onTracks = pathname.startsWith("/tracks");
  const onBooklets = pathname.startsWith("/booklets");

  return (
    <EditorialTopbar>
      <div className="book-topbar-inner">
        <BrandMark />

        <nav className="book-nav" aria-label="Primary">
          <Link href="/#tracks" aria-current={onTracks ? "page" : undefined}>
            Curriculum
          </Link>
          <Link
            href="/booklets/"
            aria-current={onBooklets ? "page" : undefined}
          >
            Booklets
          </Link>
          <a
            href={`${GITHUB_REPO_URL}/tree/main/projects`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Scripts
          </a>
        </nav>
      </div>
    </EditorialTopbar>
  );
}
