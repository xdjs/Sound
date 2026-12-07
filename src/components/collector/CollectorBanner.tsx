import Icon from "@/components/shell/Icon";
import Wordmark from "@/components/shell/Wordmark";
import { ICONS } from "@/lib/fixtures/icons";

// Dark banner; on mobile it also carries the top bar.
export default function CollectorBanner() {
  return (
    <div className="flex h-[200px] items-start justify-between bg-[linear-gradient(180deg,#0F0F0F,#262626)] p-4 md:h-[180px] md:p-0">
      <div className="contents md:hidden">
        <Wordmark inverted />
        <button aria-label="Menu" className="flex size-11 items-center justify-center">
          <Icon d={ICONS.menu} size={22} stroke="#FFF" strokeWidth={2} />
        </button>
      </div>
    </div>
  );
}
