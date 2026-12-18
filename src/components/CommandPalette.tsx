"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { GITHUB_REPO_URL, type CommandItem } from "@/data/curriculum";
import { SiteLink as Link } from "@/components/SiteLink";

interface CommandPaletteContextValue {
  openPalette: () => void;
}

const CommandPaletteContext = createContext<CommandPaletteContextValue>({
  openPalette: () => {},
});

export function BrandMark({
  href = "/",
  pill,
}: {
  href?: string;
  pill?: string;
}) {
  return (
    <Link className="brand" href={href}>
      <svg className="brand-logo" viewBox="0 0 32 32" aria-hidden="true">
        <line
          className="brand-logo-bar"
          x1="15"
          y1="5.5"
          x2="7"
          y2="26.5"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <line
          className="brand-logo-bar"
          x1="25"
          y1="5.5"
          x2="17"
          y2="26.5"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <span>Study Notes</span>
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
}: {
  label?: string;
  ariaLabel?: string;
  className?: string;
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
}: {
  cmdPlaceholder: string;
  cmdItems: CommandItem[];
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => {
          const next = !prev;
          if (next) setQuery("");
          return next;
        });
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => clearTimeout(timer);
  }, [open]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = cmdItems.filter((item) => {
    if (!normalizedQuery) return true;
    return `${item.tag} ${item.title}`.toLowerCase().includes(normalizedQuery);
  });

  function openPalette() {
    setQuery("");
    setOpen(true);
  }

  return (
    <CommandPaletteContext.Provider value={{ openPalette }}>
      {children}

      <div
        id="cmd-backdrop"
        className={`cmd-backdrop${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
      >
        <div className="cmd-modal">
          <div className="cmd-input-row">
            <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              ref={inputRef}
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
            {visibleItems.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={`${item.tag}-${item.href}`}
                  className="cmd-item"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <span className="cmd-item-tag">{item.tag}</span>
                  <span className="cmd-item-title">{item.title}</span>
                </a>
              ) : (
                <Link
                  key={`${item.tag}-${item.href}`}
                  className="cmd-item"
                  href={item.href}
                  onClick={() => setOpen(false)}
                >
                  <span className="cmd-item-tag">{item.tag}</span>
                  <span className="cmd-item-title">{item.title}</span>
                </Link>
              )
            )}
          </div>
        </div>
      </div>
    </CommandPaletteContext.Provider>
  );
}
