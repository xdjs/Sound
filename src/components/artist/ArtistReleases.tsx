import { RELEASES, RELEASE_TABS } from "@/lib/fixtures/artist";
import ReleaseCard from "./ReleaseCard";

// Releases grid: a titled section with "See All" on mobile, tabbed on desktop.
export default function ArtistReleases() {
  return (
    <section aria-label="Releases" className="flex min-w-0 flex-col gap-3.5 md:flex-[999_1_460px] md:gap-4">
      <div className="flex items-center justify-between md:hidden">
        <h2 className="font-title m-0 text-[22px] font-medium">Releases</h2>
        <a
          href="#"
          className="font-title flex h-8 items-center rounded-full border border-line px-3.5 text-[13px] font-medium"
        >
          See All
        </a>
      </div>
      <div className="hidden gap-6 border-b border-line md:flex">
        {RELEASE_TABS.map((tab, i) => (
          <span
            key={tab}
            className={`pb-2.5 text-[15px] ${i === 0 ? "border-b-2 border-[#262626] font-medium" : "text-base-500"}`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-[repeat(auto-fill,minmax(180px,1fr))] md:gap-4">
        {RELEASES.map((r) => (
          <ReleaseCard key={r.title} release={r} />
        ))}
      </div>
    </section>
  );
}
