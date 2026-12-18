import type { CSSProperties, ReactNode } from "react";
import { assetUrl, getImageDimensions } from "@/lib/assets";

export function SectionFigure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  const dims = getImageDimensions(src);
  return (
    <figure className="figure-card">
      <img
        src={assetUrl(src)}
        alt={alt}
        width={dims?.width}
        height={dims?.height}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function SleekDrawer({
  title,
  pill,
  children,
  style,
}: {
  title: ReactNode;
  pill: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <details className="sleek-drawer" style={style}>
      <summary>
        <span>{title}</span>
        <span className="drawer-pill">{pill}</span>
      </summary>
      <div className="drawer-body">{children}</div>
    </details>
  );
}

export interface ResourceRowItem {
  badgeLabel: string;
  badgeVariant: "video" | "article" | "practice";
  title: string;
  meta: string;
  href: string;
}

export function ResourceRowsList({
  heading,
  items,
}: {
  heading: ReactNode;
  items: ResourceRowItem[];
}) {
  return (
    <>
      <h3>{heading}</h3>
      <div className="res-compact-list">
        {items.map((item) => (
          <a
            key={item.title}
            className="res-row"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="res-row-left">
              <span className={`badge badge-${item.badgeVariant}`}>
                {item.badgeLabel}
              </span>
              <div>
                <div className="res-row-title">{item.title}</div>
                <div className="res-row-meta">{item.meta}</div>
              </div>
            </div>
            <svg className="ico" viewBox="0 0 24 24">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        ))}
      </div>
    </>
  );
}

export interface CompactResourceItem {
  tagLabel: string;
  tagVariant: "video" | "docs";
  title: string;
  description: ReactNode;
  href: string;
}

export function CompactDeepenList({
  items,
}: {
  items: CompactResourceItem[];
}) {
  return (
    <>
      <p>
        <strong>Deepen this topic:</strong>
      </p>
      <div className="res-compact-list">
        {items.map((item) => (
          <a
            key={item.title}
            className="res-compact-item"
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={`res-compact-tag ${item.tagVariant}`}>
              {item.tagLabel}
            </span>
            <span className="res-compact-text">
              <strong>{item.title}</strong> — {item.description}
            </span>
            <span className="res-compact-arrow">-&gt;</span>
          </a>
        ))}
      </div>
    </>
  );
}
