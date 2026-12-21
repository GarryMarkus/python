import { assetUrl, getImageDimensions } from "@/lib/assets";
import { FigureLightbox } from "@/components/FigureLightbox";

export function SectionFigure({ src, alt, caption }) {
  const dims = getImageDimensions(src);
  const url = assetUrl(src);
  return (
    <figure className="figure-card">
      <FigureLightbox
        src={url}
        alt={alt}
        width={dims?.width}
        height={dims?.height}
        caption={caption}
      />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export function SleekDrawer({ title, pill, children, style }) {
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

function ResourceIcon({ variant }) {
  if (variant === "video") {
    return (
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <polygon points="6 4 20 12 6 20 6 4" />
      </svg>
    );
  }
  if (variant === "practice") {
    return (
      <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  }
  return (
    <svg className="ico" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

export function ResourceRowsList({ items }) {
  return (
    <div className="ref-chip-row" aria-label="References">
      {items.map((item) => (
        <a
          key={item.title}
          className={`ref-chip ${item.badgeVariant}`}
          href={item.href}
          target="_blank"
          rel="noopener noreferrer"
          title={item.meta}
        >
          <span className="ref-chip-ico">
            <ResourceIcon variant={item.badgeVariant} />
          </span>
          <span className="ref-chip-title">{item.title}</span>
          <svg className="ico ref-chip-ext" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 17 17 7M7 7h10v10" />
          </svg>
        </a>
      ))}
    </div>
  );
}

export function CompactDeepenList({ items }) {
  return (
    <div className="ref-chip-row" aria-label="References">
      {items.map((item) => {
        const variant = item.tagVariant === "video" ? "video" : "article";
        return (
          <a
            key={item.title}
            className={`ref-chip ${variant}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ref-chip-ico">
              <ResourceIcon variant={variant} />
            </span>
            <span className="ref-chip-title">{item.title}</span>
            <svg className="ico ref-chip-ext" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
