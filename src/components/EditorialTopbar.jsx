"use client";

import { useEffect, useRef, useState } from "react";

export function EditorialTopbar({ children }) {
  const headerRef = useRef(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = Math.max(0, window.scrollY || document.documentElement.scrollTop);
    let ticking = false;

    function update() {
      ticking = false;
      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const y = Math.max(0, Math.min(window.scrollY || 0, maxScroll));
      const barHeight = headerRef.current?.offsetHeight ?? 64;

      if (y <= barHeight) {
        setHidden(false);
        lastY = y;
        return;
      }

      const delta = y - lastY;
      if (Math.abs(delta) < 6) return;

      setHidden(delta > 0);
      lastY = y;
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`book-topbar${hidden ? " is-hidden" : ""}`}
    >
      {children}
    </header>
  );
}
