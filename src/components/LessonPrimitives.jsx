import { assetUrl, getImageDimensions } from "@/lib/assets";
import { getThemedLessonImage } from "@/data/plates";
import { FigureLightbox } from "@/components/FigureLightbox";

export function SectionFigure({ src, alt, caption }) {
  const dims = getImageDimensions(src);
  const url = assetUrl(getThemedLessonImage(src));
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
        <span className="drawer-summary-left">
          <svg
            className="drawer-chevron"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <polyline points="6 4 10 8 6 12" />
          </svg>
          <span>{title}</span>
        </span>
        <span className="drawer-pill">{pill}</span>
      </summary>
      <div className="drawer-body">{children}</div>
    </details>
  );
}

export function CodeReveal({
  label = "Think first: try solving on paper before peeking",
  revealText = "Reveal Code",
  hideText = "Hide Code",
  children,
}) {
  return (
    <details className="code-reveal">
      <summary>
        <span className="code-reveal-hint">{label}</span>
        <span className="code-reveal-btn">
          <svg
            className="drawer-chevron"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <polyline points="6 4 10 8 6 12" />
          </svg>
          <span className="label-closed">{revealText}</span>
          <span className="label-open">{hideText}</span>
        </span>
      </summary>
      <div className="code-reveal-body">{children}</div>
    </details>
  );
}

export function ProblemBrief({ tag = "QUESTION", title, prompt, samples = [], twist }) {
  return (
    <div className="problem-brief">
      <div className="problem-brief-head">
        <span className="problem-brief-tag">{tag}</span>
        {title ? <strong className="problem-brief-title">{title}</strong> : null}
      </div>
      <p className="problem-brief-prompt">{prompt}</p>
      {samples.length > 0 ? (
        <div className="problem-samples">
          {samples.map((row, idx) => (
            <div key={idx} className="problem-sample-row">
              <span className="sample-in">{row.in}</span>
              <span className="sample-arrow" aria-hidden="true">-&gt;</span>
              <span className="sample-out">{row.out}</span>
            </div>
          ))}
        </div>
      ) : null}
      {twist ? (
        <div className="problem-twist">
          <strong>Twist:</strong> {twist}
        </div>
      ) : null}
    </div>
  );
}

export function AlgoSteps({
  title = "Algorithm",
  complexity,
  steps,
  trap,
  variant = "stamp",
  verbs = [],
}) {
  return (
    <div className={`algo-card algo-${variant}`}>
      <div className="algo-head">
        <span className="algo-title">{title}</span>
        {complexity ? <span className="algo-chip">{complexity}</span> : null}
      </div>
      <ol className="algo-list">
        {steps.map((step, idx) => (
          <li key={idx}>
            <span className="algo-idx">
              {verbs[idx] ? verbs[idx] : String(idx + 1).padStart(2, "0")}
            </span>
            <span className="algo-text">{step}</span>
          </li>
        ))}
      </ol>
      {trap ? (
        <div className="algo-trap">
          <strong>Edge case:</strong> {trap}
        </div>
      ) : null}
    </div>
  );
}

function ResourceIcon({ variant, badgeLabel }) {
  const label = (badgeLabel || "").toLowerCase();
  if (variant === "video") {
    return (
      <svg className="ref-ico" viewBox="0 0 20 20" aria-hidden="true">
        <rect x="2" y="4" width="16" height="12" rx="2.5" />
        <path d="M8.5 7.4L13 10l-4.5 2.6V7.4z" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (variant === "practice") {
    return (
      <svg className="ref-ico" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M7 6L3.2 10 7 14" />
        <path d="M13 6l3.8 4L13 14" />
        <path d="M11 4.5l-2 11" />
      </svg>
    );
  }
  if (label === "roadmap") {
    return (
      <svg className="ref-ico" viewBox="0 0 20 20" aria-hidden="true">
        <path d="M3 5l4.5-1.5L12.5 5 17 3.5V15l-4.5 1.5L7.5 15 3 16.5V5z" />
        <path d="M7.5 3.5V15" />
        <path d="M12.5 5v11.5" />
      </svg>
    );
  }
  if (label === "reference") {
    return (
      <svg className="ref-ico" viewBox="0 0 20 20" aria-hidden="true">
        <rect x="3" y="3" width="14" height="14" rx="2" />
        <path d="M3 8h14" />
        <path d="M8 8v9" />
      </svg>
    );
  }
  return (
    <svg className="ref-ico" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M5 2.5h7l3.5 3.5V17a1.2 1.2 0 0 1-1.2 1.2H5A1.2 1.2 0 0 1 3.8 17V3.7A1.2 1.2 0 0 1 5 2.5z" />
      <path d="M11.8 2.5v3.7h3.7" />
      <path d="M6.8 10.2h6.4" />
      <path d="M6.8 13.5h4.2" />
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
            <ResourceIcon variant={item.badgeVariant} badgeLabel={item.badgeLabel} />
          </span>
          <span className="ref-chip-title">{item.title}</span>
          <span className="ref-chip-kind">{item.badgeLabel || item.badgeVariant}</span>
          <svg className="ref-chip-ext" viewBox="0 0 16 16" aria-hidden="true">
            <path d="M5 11L11 5M6 5h5v5" />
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
        const kind = item.tagLabel || (variant === "video" ? "Video" : "Docs");
        return (
          <a
            key={item.title}
            className={`ref-chip ${variant}`}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="ref-chip-ico">
              <ResourceIcon variant={variant} badgeLabel={kind} />
            </span>
            <span className="ref-chip-title">{item.title}</span>
            <span className="ref-chip-kind">{kind}</span>
            <svg className="ref-chip-ext" viewBox="0 0 16 16" aria-hidden="true">
              <path d="M5 11L11 5M6 5h5v5" />
            </svg>
          </a>
        );
      })}
    </div>
  );
}
