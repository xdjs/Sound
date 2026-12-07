import Icon from "@/components/shell/Icon";
import { ARTIST, BELL_ICON } from "@/lib/fixtures/artist";
import FollowButton from "./FollowButton";

// Avatar overlapping the banner, name and wallet; notify and follow sit at the right on desktop.
export default function ArtistHeader() {
  return (
    <div className="-mt-10 flex flex-wrap items-end gap-4 md:-mt-[72px] md:gap-6">
      <span
        className="size-24 flex-none rounded-xl border-[3px] border-white shadow-[0_8px_20px_rgba(0,0,0,.15)] md:size-36 md:border-4 md:shadow-[0_8px_24px_rgba(0,0,0,.15)]"
        style={{ background: ARTIST.avatarColor }}
      />
      <div className="flex flex-col gap-0.5 pb-1 md:flex-[1_1_260px] md:gap-1 md:pb-1.5">
        <h1 className="font-title m-0 text-2xl font-medium md:text-4xl">
          {ARTIST.name} <span className="text-base text-[#EB5CBB] md:text-2xl">●</span>
        </h1>
        <span className="font-mono text-[13px] text-base-500">{ARTIST.address}</span>
      </div>
      <div className="hidden gap-2.5 pb-1.5 md:flex">
        <button
          aria-label="Notify me"
          className="flex size-11 items-center justify-center rounded-md border border-line bg-white"
        >
          <Icon d={BELL_ICON} stroke="#262626" strokeWidth={2} />
        </button>
        <FollowButton />
      </div>
    </div>
  );
}
