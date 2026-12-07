import Icon from "@/components/shell/Icon";
import { CHEVRON_DOWN_ICON } from "@/lib/fixtures/charts";

// Mobile: "Mints" sort dropdown trigger.
export default function SortMenu() {
  return (
    <button className="flex h-[33px] w-[160px] items-center justify-between rounded-lg bg-white px-3 text-sm leading-[18px] font-semibold text-[#262626] shadow-[0_4px_20px_rgba(0,0,0,.1)] md:hidden">
      Mints
      <Icon d={CHEVRON_DOWN_ICON} size={12} stroke="#262626" strokeWidth={3} />
    </button>
  );
}
