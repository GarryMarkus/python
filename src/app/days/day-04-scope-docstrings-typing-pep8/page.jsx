import { getDayMetadata, renderDayPage } from "@/lib/dayPage";

const SLUG = "day-04-scope-docstrings-typing-pep8";
export const metadata = getDayMetadata(SLUG);

export default function Day04Page() {
  return renderDayPage(SLUG);
}
