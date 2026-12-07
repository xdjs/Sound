import { COLLECTOR } from "@/lib/fixtures/collector";

// Desktop rank badge: dashed ring with the collector's rank.
export default function TopCollectorBadge() {
  return (
    <div className="flex size-[84px] flex-none flex-col items-center justify-center rounded-full border-[1.5px] border-dashed border-base-500">
      <span className="text-[9px] whitespace-nowrap tracking-[0.6px] text-base-500">TOP COLLECTOR</span>
      <span className="font-title text-[24px] font-medium">{COLLECTOR.rank}th</span>
    </div>
  );
}
