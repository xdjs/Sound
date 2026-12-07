import { COLLECTOR } from "@/lib/fixtures/collector";

// Followers, collected and artists backed: stacked on mobile, inline on desktop.
export default function CollectorStats() {
  return (
    <div className="flex gap-7 md:gap-10">
      {COLLECTOR.stats.map((s) => (
        <div key={s.label} className="flex flex-col md:block">
          <span className="font-title text-[20px] font-medium md:text-[28px]">{s.value}</span>{" "}
          <span className="text-[13px] text-base-500 md:text-[14px]">{s.label}</span>
        </div>
      ))}
    </div>
  );
}
