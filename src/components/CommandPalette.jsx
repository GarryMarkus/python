"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { filterCommands } from "@/lib/search";
import { GITHUB_REPO_URL } from "@/data/site";
import { SiteLink as Link } from "@/components/SiteLink";

const CommandPaletteContext = createContext({
  openPalette: () => {},
});

export function BrandMark({ href = "/", pill }) {
  return (
    <Link className="brand" href={href}>
      <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true">
        <rect x="1" y="1" width="30" height="30" rx="8" fill="#090a0d" />
        <polyline
          points="8.5 10.5 15 16 8.5 21.5"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="16.5"
          y1="21.5"
          x2="23.5"
          y2="21.5"
          stroke="#10b981"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="21.5" cy="11.5" r="2.6" fill="#60a5fa" />
      </svg>
      <span>python</span>
      {pill ? <span className="beta-pill">{pill}</span> : null}
    </Link>
  );
}

export function GitHubIconButton() {
  return (
    <a
      className="btn-icon-only"
      href={GITHUB_REPO_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="GitHub repository"
      title="GitHub repository"
    >
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    </a>
  );
}

export function CommandPaletteTrigger({
  label = "Search",
  ariaLabel = "Open command palette",
  className = "btn-icon",
}) {
  const { openPalette } = useContext(CommandPaletteContext);
  return (
    <button
      className={className}
      type="button"
      aria-label={ariaLabel}
      onClick={openPalette}
    >
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-3.5-3.5" />
      </svg>
      <span>{label}</span>
      <span className="kbd">Ctrl+K</span>
    </button>
  );
}

export function CommandPaletteProvider({
  cmdPlaceholder,
  cmdItems,
  children,
}) {
  const [query, setQuery] = useState("");
  const dialog = useRef(null);

  function openPalette() {
    setQuery("");
    dialog.current.showModal();
  }

  useEffect(() => {
    function onKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (dialog.current.open) dialog.current.close();
        else openPalette();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const visibleItems = filterCommands(cmdItems, query);

  return (
    <CommandPaletteContext.Provider value={{ openPalette }}>
      {children}

      <dialog
        ref={dialog}
        id="cmd-backdrop"
        className="cmd-backdrop"
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current.close();
        }}
      >
        <div className="cmd-modal">
          <div className="cmd-input-row">
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              autoFocus
              id="cmd-input"
              className="cmd-input"
              type="text"
              placeholder={cmdPlaceholder}
              aria-label={cmdPlaceholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <span className="kbd">ESC</span>
          </div>
          <div className="cmd-results">
            {!visibleItems.length && <span role="status">No matches found.</span>}
            {visibleItems.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={`${item.tag}-${item.href}`}
                  className="cmd-item"
                  href={item.href}
                  onClick={() => dialog.current.close()}
                >
                  <span className="cmd-item-tag">{item.tag}</span>
                  <span className="cmd-item-title">{item.title}</span>
                </a>
              ) : (
                <Link
                  key={`${item.tag}-${item.href}`}
                  className="cmd-item"
                  href={item.href}
                  onClick={() => dialog.current.close()}
                >
                  <span className="cmd-item-tag">{item.tag}</span>
                  <span className="cmd-item-title">{item.title}</span>
                </Link>
              )
            )}
          </div>
        </div>
      </dialog>
    </CommandPaletteContext.Provider>
  );
}
