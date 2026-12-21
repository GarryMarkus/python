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
    <ul className="side-nav">
      {items.map((item) => {
        const isActive = item.href === activeHref;
        return (
          <li key={item.href}>
            <a
              href={item.href}
              className={isActive ? "active" : undefined}
              aria-current={isActive ? "location" : undefined}
            >
              {item.sideLabel}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
