"use client";

import { useMemo, useState } from "react";
import { EDITORIAL_PLATES } from "@/data/plates";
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
    <div>
      <div className="booklets-toolbar-ed">
        <div className="book-filter-bar" style={{ marginBlockEnd: 0 }} role="group" aria-label="Filter by track">
          <button
            type="button"
            className="book-filter-link"
            aria-pressed={selectedTrack === "all"}
            onClick={() => setSelectedTrack("all")}
          >
            <span>All Booklets</span>
            <span className="book-filter-count">({totalCount})</span>
          </button>
          {groups.map((group) => (
            <button
              key={group.trackId}
              type="button"
              className="book-filter-link"
              aria-pressed={selectedTrack === group.trackId}
              onClick={() => setSelectedTrack(group.trackId)}
            >
              <span>{group.filterTabLabel.replace(/^\d+\s+/, "")}</span>
              <span className="book-filter-count">({group.booklets.length})</span>
            </button>
          ))}
        </div>

        <div className="booklets-search-ed">
          <svg className="ico booklets-search-ico" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter chapters..."
            aria-label="Filter chapter booklets"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="booklets-search-clear"
            >
              ×
            </button>
          ) : null}
        </div>
      </div>

      {isFiltered ? (
        <div className="booklets-result-ed">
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
      ) : null}

      {visibleGroups.length === 0 ? (
        <div className="booklets-empty-ed">
          <p>No chapter booklets match your filter.</p>
          <button
            type="button"
            className="book-btn-quiet"
            onClick={() => {
              setSelectedTrack("all");
              setQuery("");
            }}
          >
            Show all {totalCount} booklets
          </button>
        </div>
      ) : (
        visibleGroups.map((group) => {
          const groupBytes = group.booklets.reduce(
            (sum, b) => sum + (b.sizeBytes || 0),
            0
          );
          const plate = EDITORIAL_PLATES[group.trackId];

          return (
            <section
              key={group.trackId}
              id={`track-${group.trackId}`}
              aria-labelledby={`booklet-group-${group.trackId}`}
              className="booklets-group-ed"
            >
              <div className="booklets-group-banner">
                <div className="booklets-group-copy">
                  <span className="book-part-label">{group.numLabel}</span>
                  <h2 id={`booklet-group-${group.trackId}`}>
                    {group.moduleTitle}
                  </h2>
                  <div className="booklets-group-meta-line">
                    <span>
                      {group.booklets.length}{" "}
                      {group.booklets.length === 1 ? "PDF" : "PDFs"}
                    </span>
                    {groupBytes > 0 ? (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>{formatBytes(groupBytes)}</span>
                      </>
                    ) : null}
                    <span aria-hidden="true">·</span>
                    <Link
                      href={`/tracks/${group.trackId}/`}
                      className="book-text-link"
                      style={{ fontSize: "0.84rem" }}
                    >
                      <span>Open roadmap</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>

                {plate ? (
                  <div className="booklets-group-plate">
                    <img src={assetUrl(plate.src)} alt="" aria-hidden="true" />
                  </div>
                ) : null}
              </div>

              <ol className="book-toc-list">
                {group.booklets.map((booklet) => {
                  const sizeLabel = formatBytes(booklet.sizeBytes);
                  const num = String(booklet.dayNumber).padStart(2, "0");

                  return (
                    <li key={booklet.slug} className="book-toc-row">
                      <span className="book-toc-index" aria-hidden="true">
                        {group.trackId === "dsa" ? `D${num}` : num}
                      </span>

                      <div className="book-toc-body">
                        <h3 className="book-toc-title">
                          <a
                            href={assetUrl(booklet.pdfHref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="card-link"
                            title={`Open PDF: ${booklet.dayCode} · ${booklet.title}`}
                          >
                            {booklet.title}
                          </a>
                        </h3>
                        <p className="book-toc-summary">{booklet.summary}</p>
                      </div>

                      <div className="booklet-actions-ed">
                        <span>{sizeLabel || "PDF"}</span>
                        {booklet.pdfGrayscaleHref ? (
                          <a
                            href={assetUrl(booklet.pdfGrayscaleHref)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="booklet-action-link"
                            title={`Open grayscale PDF: ${booklet.dayCode}`}
                          >
                            Grayscale
                          </a>
                        ) : null}
                        <a
                          href={assetUrl(booklet.pdfHref)}
                          download
                          className="booklet-action-link"
                          aria-label={`Download ${booklet.dayCode} PDF`}
                        >
                          Download
                        </a>
                        <Link
                          href={`/days/${booklet.slug}/`}
                          className="booklet-action-link is-primary"
                          aria-label={`Study ${booklet.dayCode} lesson`}
                        >
                          Read →
                        </Link>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })
      )}
    </div>
  );
}
