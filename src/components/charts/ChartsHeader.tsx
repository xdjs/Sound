import Icon from "@/components/shell/Icon";
import Wordmark from "@/components/shell/Wordmark";
import { ICONS } from "@/lib/fixtures/icons";

// Mobile top bar (wordmark + menu), desktop search, and the page title (visible on desktop only).
export default function ChartsHeader() {
  return (
    <>
      <div className="flex items-center justify-between md:hidden">
        <Wordmark />
        <button aria-label="Menu" className="flex size-11 items-center justify-center">
          <Icon d={ICONS.menu} size={22} stroke="#262626" strokeWidth={2} />
        </button>
      </div>
      <label className="hidden md:flex">
        <span className="sr-only">Search</span>
        <input
          placeholder="Search for anything"
          className="h-10 flex-1 rounded-lg border border-line px-4 text-sm"
        />
      </label>
      <h1 className="font-title sr-only m-0 text-4xl font-medium md:not-sr-only">Charts</h1>
    </>
  );
}
