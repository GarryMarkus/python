"use client";

import { useEffect, useState } from "react";
import { CHECKPOINT_EVENT } from "@/components/CheckpointMeter";
import { InlineText } from "@/components/InlineText";

export function LessonChecklist({ items }) {
  const [checkedMap, setCheckedMap] = useState({});

  useEffect(() => {
    const initial = {};
    for (const item of items) {
      initial[item.id] =
        localStorage.getItem(`studyhub-check-${item.id}`) === "true";
    }
    setCheckedMap(initial);
  }, [items]);

  function toggle(id, nextValue) {
    localStorage.setItem(`studyhub-check-${id}`, String(nextValue));
    setCheckedMap((prev) => ({ ...prev, [id]: nextValue }));
    window.dispatchEvent(new Event(CHECKPOINT_EVENT));
  }

  return (
    <ul className="checklist">
      {items.map((item) => {
        const isChecked = checkedMap[item.id] === true;
        return (
          <li key={item.id} className={isChecked ? "checked" : undefined}>
            <input
              type="checkbox"
              id={item.id}
              checked={isChecked}
              onChange={(e) => toggle(item.id, e.target.checked)}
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
