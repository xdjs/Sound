import Icon from "@/components/shell/Icon";
import { SHARE_ICON } from "@/lib/fixtures/charts";
import { ROUTES } from "@/lib/routes";

// Mobile: Viral / Top chart tabs with a 2 px underline, share button on the right.
export default function ChartTabs() {
  const tab = "font-title border-b-2 pb-1 text-[22px] leading-[26px] font-medium";
  return (
    <div className="flex h-[33px] items-end gap-6 border-b border-base-200 md:hidden">
      <a href="#" className={`${tab} border-transparent text-base-500`}>
        Viral
      </a>
      <a href={ROUTES.charts} aria-current="page" className={`${tab} border-ink text-base-800`}>
        Top
      </a>
      <button
        aria-label="Share"
        className="mb-1 ml-auto flex size-8 items-center justify-center rounded-md bg-base-800"
      >
        <Icon d={SHARE_ICON} size={14} stroke="#FFF" strokeWidth={2.4} />
      </button>
    </div>
  );
}
