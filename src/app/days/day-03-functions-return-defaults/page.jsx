import { getDayMetadata, renderDayPage } from "@/lib/dayPage";

const SLUG = "day-03-functions-return-defaults";
export const metadata = getDayMetadata(SLUG);

export default function Day03Page() {
  return renderDayPage(SLUG);
}
