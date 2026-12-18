import { getDayMetadata, renderDayPage } from "@/lib/dayPage";

const SLUG = "day-02-numbers-arithmetic-rounding";
export const metadata = getDayMetadata(SLUG);

export default function Day02Page() {
  return renderDayPage(SLUG);
}
