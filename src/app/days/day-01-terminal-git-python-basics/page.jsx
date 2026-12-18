import { getDayMetadata, renderDayPage } from "@/lib/dayPage";

const SLUG = "day-01-terminal-git-python-basics";
export const metadata = getDayMetadata(SLUG);

export default function Day01Page() {
  return renderDayPage(SLUG);
}
