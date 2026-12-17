import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDayBySlug } from "@/data/curriculum";
import { DAY_CONTENT_MAP } from "@/content/days";
import { LessonShell } from "@/components/LessonShell";

export function getDayMetadata(slug: string): Metadata {
  const day = getDayBySlug(slug);
  if (!day) return {};
  return {
    title: day.pageTitle,
    description: day.description,
  };
}

export function renderDayPage(slug: string) {
  const day = getDayBySlug(slug);
  const Content = DAY_CONTENT_MAP[slug];

  if (!day || !Content) {
    notFound();
  }

  return (
    <LessonShell day={day}>
      <Content />
    </LessonShell>
  );
}
