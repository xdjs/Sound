import type { Reward } from "@/lib/fixtures/song";

// Bordered 160 px card on mobile; shadowed card with an empty badge circle on desktop.
export default function RewardCard({ reward }: { reward: Reward }) {
  return (
    <div className="flex flex-[0_0_160px] flex-col gap-2 rounded-xl border border-line p-3.5 md:rounded md:border-0 md:p-3 md:shadow-[0_1px_6px_rgba(0,0,0,.12)]">
      <span className="hidden size-9 rounded-full border border-dashed border-base-400 md:block" />
      <span className="font-title text-[15px] font-medium md:text-sm md:text-ink">{reward.title}</span>
      <span className="text-xs leading-[1.45] text-base-500 md:leading-4 md:text-[#262626]">{reward.body}</span>
      <span className="flex h-6 items-center self-start rounded-full bg-base-200 px-2.5 text-[11px] md:h-5 md:rounded-xs md:bg-line md:px-2">
        {reward.status}
      </span>
    </div>
  );
}
