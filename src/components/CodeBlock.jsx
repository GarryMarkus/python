"use client";

import { useState } from "react";

export function CodeBlock({ title, code, style }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  }

  return (
    <div className="code-block" style={style}>
      <div className="code-header">
        <span>{title}</span>
        <button className="copy-btn" type="button" onClick={handleCopy}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre role="region" aria-label={title} tabIndex={0}>
        <code>{code}</code>
      </pre>
    </div>
  );
}
