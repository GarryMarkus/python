"use client";

import { setChecked, useChecklist } from "@/lib/progress";
import { InlineText } from "@/components/InlineText";

export function LessonChecklist({ items }) {
  const checked = useChecklist(items.map((item) => item.id));

  return (
    <ul className="checklist">
      {items.map((item) => {
        const isChecked = checked.has(item.id);
        return (
          <li key={item.id} className={isChecked ? "checked" : undefined}>
            <input
              type="checkbox"
              id={item.id}
              checked={isChecked}
              onChange={(e) => setChecked(item.id, e.target.checked)}
            />
            <label htmlFor={item.id}>
              <InlineText parts={item.label} />
            </label>
          </li>
        );
      })}
    </ul>
  );
}
