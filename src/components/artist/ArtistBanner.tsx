import Icon from "@/components/shell/Icon";
import Wordmark from "@/components/shell/Wordmark";
import { ICONS } from "@/lib/fixtures/icons";

// Dark banner across the top; on mobile it also carries the wordmark and menu.
export default function ArtistBanner() {
  return (
    <div className="flex h-[232px] items-start justify-between bg-[linear-gradient(180deg,#0F0F0F,#262626)] p-4 md:h-[200px] md:p-0">
      <div className="flex w-full items-center justify-between md:hidden">
        <Wordmark inverted />
        <button aria-label="Menu" className="flex size-11 items-center justify-center">
          <Icon d={ICONS.menu} size={22} stroke="#FFF" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
