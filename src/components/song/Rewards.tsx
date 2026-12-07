import { REWARDS, REWARDS_MOBILE } from "@/lib/fixtures/song";
import RewardCard from "./RewardCard";
import SongSectionHeader from "./SongSectionHeader";

// A sideways row of cards on mobile, a two-column grid on desktop.
export default function Rewards() {
  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <SongSectionHeader
        title="Rewards"
        subtitle="View all rewards and perks for collecting this release."
        mobileSubtitle="Perks for collecting this release."
      />
      <div className="no-scrollbar -mr-4 flex gap-2.5 overflow-x-auto md:hidden">
        {REWARDS_MOBILE.map((r) => (
          <RewardCard key={r.title} reward={r} />
        ))}
      </div>
      <div className="hidden grid-cols-2 gap-3 md:grid">
        {REWARDS.map((r) => (
          <RewardCard key={r.title} reward={r} />
        ))}
      </div>
    </section>
  );
}
