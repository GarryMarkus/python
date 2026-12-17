import { Fragment } from "react";
import type { InlinePart } from "@/data/curriculum";

export function InlineText({ parts }: { parts: InlinePart[] }) {
  return (
    <>
      {parts.map((part, idx) => {
        if (typeof part === "string") {
          return <Fragment key={idx}>{part}</Fragment>;
        }
        if ("code" in part) {
          return <code key={idx}>{part.code}</code>;
        }
        if ("strong" in part) {
          return <strong key={idx}>{part.strong}</strong>;
        }
        if ("strongCode" in part) {
          return (
            <strong key={idx}>
              <code>{part.strongCode}</code>
            </strong>
          );
        }
        return null;
      })}
    </>
  );
}
