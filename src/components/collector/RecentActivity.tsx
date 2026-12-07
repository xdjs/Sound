import { RECENT_ACTIVITY } from "@/lib/fixtures/collector";

// Latest collects; desktop only.
export default function RecentActivity() {
  return (
    <section className="hidden flex-[1_1_320px] flex-col gap-3 md:flex">
      <h2 className="font-title m-0 text-[22px] font-medium">Recent activity</h2>
      {RECENT_ACTIVITY.map((a) => (
        <div key={a.title} className="flex items-center gap-3 border-b border-hairline py-1.5">
          <span className="size-10 flex-none rounded-md" style={{ background: a.color }} />
          <span className="flex-1 text-[14px]">
            <b>Collected</b> {a.title}
          </span>
          <span className="text-[12px] text-base-500">{a.when}</span>
        </div>
      ))}
    </section>
  );
}
