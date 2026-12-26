"use client";

import { useMemo, useState } from "react";
import { SiteLink as Link } from "@/components/SiteLink";
import { assetUrl } from "@/lib/assets";

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return null;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} KB`;
}

export function BookletsIndex({ groups }) {
  const [selectedTrack, setSelectedTrack] = useState("all");
  const [query, setQuery] = useState("");

  const totalCount = useMemo(
    () => groups.reduce((sum, g) => sum + g.booklets.length, 0),
    [groups]
  );
  const totalBytes = useMemo(
    () =>
      groups.reduce(
        (sum, g) => sum + g.booklets.reduce((s, b) => s + (b.sizeBytes || 0), 0),
        0
      ),
    [groups]
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    return groups
      .filter((g) => selectedTrack === "all" || g.trackId === selectedTrack)
      .map((g) => ({
        ...g,
        booklets: normalizedQuery
          ? g.booklets.filter((b) =>
              `${b.dayCode} ${b.title} ${b.summary} ${g.moduleTitle}`
                .toLowerCase()
                .includes(normalizedQuery)
            )
          : g.booklets,
      }))
      .filter((g) => g.booklets.length > 0);
  }, [groups, selectedTrack, normalizedQuery]);

  const shownCount = visibleGroups.reduce((sum, g) => sum + g.booklets.length, 0);
  const isFiltered = selectedTrack !== "all" || Boolean(normalizedQuery);

  return (
    <div className="booklets-shell">
      <header className="booklets-hero">
        <div className="booklets-hero-row">
          <div>
            <h1 className="booklets-title">
              Chapter <span>Index</span>
            </h1>
            <p className="booklets-sub">
              Print-ready LaTeX PDF booklets synced with every published day course.
            </p>
          </div>

          <div className="booklets-stats" aria-label="Library summary">
            <div className="booklets-stat">
              <strong>{totalCount}</strong>
              <span>PDFs</span>
            </div>
            <div className="booklets-stat">
              <strong>{groups.length}</strong>
              <span>{groups.length === 1 ? "Track" : "Tracks"}</span>
            </div>
            {totalBytes > 0 && (
              <div className="booklets-stat">
                <strong>{formatBytes(totalBytes)}</strong>
                <span>Total</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="booklets-toolbar">
        <div className="booklets-filters" role="group" aria-label="Filter by track">
          <button
            type="button"
            onClick={() => setSelectedTrack("all")}
            className={`booklets-pill${selectedTrack === "all" ? " is-active" : ""}`}
          >
            <span>All</span>
            <span className="booklets-pill-count">{totalCount}</span>
          </button>
          {groups.map((group) => {
            const active = selectedTrack === group.trackId;
            return (
              <button
                key={group.trackId}
                type="button"
                onClick={() => setSelectedTrack(group.trackId)}
                className={`booklets-pill${active ? " is-active" : ""}`}
              >
                <span>{group.filterTabLabel}</span>
                <span className="booklets-pill-count">{group.booklets.length}</span>
              </button>
            );
          })}
        </div>

        <div className="booklets-search">
          <svg className="ico booklets-search-ico" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search chapters..."
            aria-label="Filter chapter booklets"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="booklets-search-clear"
            >
              <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {isFiltered && (
        <div className="booklets-result-bar">
          <span>
            Showing <strong>{shownCount}</strong> of {totalCount} booklets
          </span>
          <button
            type="button"
            onClick={() => {
              setSelectedTrack("all");
              setQuery("");
            }}
          >
            Reset filters
          </button>
        </div>
      )}

      {visibleGroups.length === 0 ? (
        <div className="booklets-empty">
          <p>No chapter booklets match your filter.</p>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => {
              setSelectedTrack("all");
              setQuery("");
            }}
          >
            Show all {totalCount} booklets
          </button>
        </div>
      ) : (
        <div className="booklets-groups">
          {visibleGroups.map((group) => {
            const groupBytes = group.booklets.reduce(
              (sum, b) => sum + (b.sizeBytes || 0),
              0
            );

            return (
              <section
                key={group.trackId}
                id={`track-${group.trackId}`}
                aria-labelledby={`booklet-group-${group.trackId}`}
                className="booklets-group"
              >
                <div className="booklets-group-head">
                  <img
                    src={assetUrl(group.coverSrc)}
                    alt=""
                    aria-hidden="true"
                    className="booklets-group-cover"
                  />
                  <div className="booklets-group-scrim" aria-hidden="true" />

                  <div className="booklets-group-meta">
                    <div className="booklets-group-badges">
                      <span className="meta-chip blue">{group.numLabel}</span>
                      <span className="booklets-group-stat">
                        {group.booklets.length}{" "}
                        {group.booklets.length === 1 ? "PDF" : "PDFs"}
                      </span>
                      {groupBytes > 0 && (
                        <span className="booklets-group-stat">
                          {formatBytes(groupBytes)}
                        </span>
                      )}
                    </div>
                    <h2 id={`booklet-group-${group.trackId}`}>
                      {group.moduleTitle}
                    </h2>
                    <Link
                      href={`/tracks/${group.trackId}/`}
                      className="booklets-group-link"
                    >
                      <span>Open roadmap</span>
                      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14m-6-6 6 6-6 6" />
                      </svg>
                    </Link>
                  </div>
                </div>

                <div className="booklets-grid">
                  {group.booklets.map((booklet) => {
                    const sizeLabel = formatBytes(booklet.sizeBytes);
                    const num = String(booklet.dayNumber).padStart(2, "0");

                    return (
                      <article key={booklet.slug} className="booklet-card">
                        <div className="booklet-card-main">
                          <a
                            href={assetUrl(booklet.pdfHref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="booklet-num"
                            title={`Open PDF: ${booklet.dayCode} · ${booklet.title}`}
                          >
                            {num}
                          </a>
                          <div className="booklet-body">
                            <h3>
                              <a
                                href={assetUrl(booklet.pdfHref)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="booklet-title-link"
                                title={`Open PDF: ${booklet.dayCode} · ${booklet.title}`}
                              >
                                {booklet.title}
                              </a>
                            </h3>
                            <p>{booklet.summary}</p>
                            <div className="booklet-size-row">
                              <span>{sizeLabel || "PDF"}</span>
                              {booklet.pdfGrayscaleHref && (
                                <>
                                  <span aria-hidden="true">·</span>
                                  <a
                                    href={assetUrl(booklet.pdfGrayscaleHref)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="booklet-gs-link"
                                    title={`Open grayscale PDF: ${booklet.dayCode}`}
                                  >
                                    Grayscale
                                  </a>
                                </>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="booklet-actions">
                          <a
                            href={assetUrl(booklet.pdfHref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="booklet-act is-open"
                            aria-label={`Open ${booklet.dayCode} PDF`}
                            title="Open PDF"
                          >
                            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" y1="14" x2="21" y2="3" />
                            </svg>
                          </a>
                          <a
                            href={assetUrl(booklet.pdfHref)}
                            download
                            className="booklet-act is-dl"
                            aria-label={`Download ${booklet.dayCode} PDF`}
                            title="Download PDF"
                          >
                            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                              <polyline points="7 10 12 15 17 10" />
                              <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                          </a>
                          <Link
                            href={`/days/${booklet.slug}/`}
                            className="booklet-act is-lesson"
                            aria-label={`Study ${booklet.dayCode} lesson`}
                            title="Open day lesson"
                          >
                            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
                              <path d="M5 12h14m-6-6 6 6-6 6" />
                            </svg>
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
