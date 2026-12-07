import Icon from "@/components/shell/Icon";
import { CHART_KINDS } from "@/lib/fixtures/charts";

// Mobile: swipeable 150 px chart categories, Sounds active.
export default function ChartKindsMobile() {
  return (
    <div className="no-scrollbar -mx-4 -mt-2 overflow-x-auto md:hidden">
      <div className="flex w-max gap-3 px-4 pt-1 pb-3">
        {CHART_KINDS.map((kind, i) => (
          <button
            key={kind.label}
            aria-pressed={i === 0}
            className={`font-title flex w-[150px] items-center gap-2 rounded-md px-4 py-2 text-base leading-5 font-medium ${
              i === 0 ? "bg-base-800 text-white" : "bg-base-100 text-base-800"
            }`}
          >
            <Icon d={kind.d} size={16} strokeWidth={2.2} />
            {kind.label}
          </button>
        ))}
      </div>
    </div>
  );
}
