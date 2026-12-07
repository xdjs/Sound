import { ICONS } from "@/lib/fixtures/icons";
import Icon from "./Icon";
import Wordmark from "./Wordmark";

// Wordmark and menu across the top of a page on mobile; `inverted` for dark headers.
export default function MobileTopBar({ inverted = false }: { inverted?: boolean }) {
  return (
    <div className="flex items-center justify-between self-stretch md:hidden">
      <Wordmark inverted={inverted} />
      <button aria-label="Menu" className="flex size-11 items-center justify-center">
        <Icon d={ICONS.menu} size={22} stroke={inverted ? "#FFF" : "#262626"} strokeWidth={2} />
      </button>
    </div>
  );
}
