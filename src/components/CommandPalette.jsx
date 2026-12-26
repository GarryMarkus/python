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
        <path
          className="brand-logo-stem"
          fill="#1c1917"
          d="M13.5 5.4 C8.2 5.4 5.2 8.7 5.2 12.7 C5.2 16.6 8.1 19.6 13.0 19.6 L14.5 19.6 L14.5 25.0 C14.5 25.8 14.0 26.2 13.0 26.3 L13.0 27.3 L18.3 27.3 L18.3 26.3 C17.4 26.2 16.9 25.8 16.9 25.0 L16.9 7.6 L20.6 7.6 L20.6 25.0 C20.6 25.8 20.1 26.2 19.2 26.3 L19.2 27.3 L24.6 27.3 L24.6 26.3 C23.7 26.2 23.2 25.8 23.2 25.0 L23.2 7.6 C24.7 7.6 25.5 7.9 25.9 8.6 L26.8 8.3 L26.3 5.4 Z"
        />
        <path
          className="brand-logo-guide"
          fill="#1e3a8a"
          d="M14.5 7.6 L13.3 7.6 C10.2 7.6 8.4 9.7 8.4 12.6 C8.4 15.6 10.3 17.5 13.3 17.5 L14.5 17.5 Z"
        />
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
