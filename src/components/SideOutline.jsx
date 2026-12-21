"use client";

import { useEffect, useState } from "react";

export function SideOutline({ items }) {
  const [activeHref, setActiveHref] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter(Boolean);
    if (!sections.length) return;

    const visible = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.boundingClientRect.top);
          else visible.delete(entry.target.id);
        }
        if (visible.size) {
          const top = [...visible.entries()].sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]))[0][0];
          setActiveHref(`#${top}`);
        }
      },
      { rootMargin: "-10% 0px -65% 0px", threshold: [0, 0.25] }
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [items]);

  return (
    <ul className="side-nav" aria-label="Section timeline">
      {items.map((item, idx) => {
        const isActive = item.href === activeHref;
        const shortLabel = item.pillLabel.replace(/^\d+\s+/, "");
        const stepNum = String(idx + 1).padStart(2, "0");
        return (
          <li key={item.href}>
            <a
              href={item.href}
              className={isActive ? "active" : undefined}
              aria-current={isActive ? "location" : undefined}
              title={item.sideLabel}
            >
              <span className="side-step-dot" aria-hidden="true" />
              <span className="side-step-num">{stepNum}</span>
              <span className="side-step-label">{shortLabel}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
