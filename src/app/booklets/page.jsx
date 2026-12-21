import { pageMetadata } from "@/data/site";
import { HUB_CMD_ITEMS } from "@/data/curriculum";
import { getBookletGroups } from "@/lib/booklets";
import {
  BrandMark,
  CommandPaletteProvider,
  CommandPaletteTrigger,
  GitHubIconButton,
} from "@/components/CommandPalette";
import { BookletsIndex } from "@/components/BookletsIndex";
import { SiteFooter } from "@/components/SiteFooter";

export const metadata = pageMetadata(
  "/booklets/",
  "Chapter Index",
  "Printable LaTeX PDF chapter booklets synced with every published Python & AI/ML day course."
);

export default function BookletsPage() {
  const groups = getBookletGroups();

  return (
    <CommandPaletteProvider
      cmdPlaceholder="Jump to any track, day, or topic (git, venv, round, modulo...)"
      cmdItems={HUB_CMD_ITEMS}
    >
      <main className="hub-container track-roadmap-shell">
        <div className="page-masthead">
          <div className="page-masthead-left">
            <BrandMark pill="PDF INDEX" />
          </div>
          <div className="hero-masthead-actions">
            <GitHubIconButton />
            <CommandPaletteTrigger label="Jump" />
          </div>
        </div>

        <BookletsIndex groups={groups} />
        <SiteFooter />
      </main>
    </CommandPaletteProvider>
  );
}
