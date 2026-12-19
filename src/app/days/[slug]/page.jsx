import { pageMetadata } from "@/data/site";
import { notFound } from "next/navigation";
import { DAYS, getDayBySlug } from "@/data/curriculum";
import { LessonShell } from "@/components/LessonShell";

export const dynamicParams = false;

export function generateStaticParams() {
  return DAYS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const day = getDayBySlug((await params).slug);
  if (!day) notFound();
  return pageMetadata(`/days/${day.slug}/`, day.pageTitle, day.description);
}

export default async function DayPage({ params }) {
  const day = getDayBySlug((await params).slug);
  if (!day) notFound();

  const number = String(day.dayNumber).padStart(2, "0");
  const { default: Content } = await import(
    `../../../content/days/day${number}.jsx`
  );

  return (
    <LessonShell day={day}>
      <Content />
    </LessonShell>
  );
}
