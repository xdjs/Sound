import Icon from "@/components/shell/Icon";
import { SONG, SONG_ICONS } from "@/lib/fixtures/song";
import { ROUTES } from "@/lib/routes";

// Artist avatar, name and follower count with Notify me and Follow.
export default function ArtistRow() {
  return (
    <div className="flex items-center gap-3 md:pl-7">
      <span className="size-11 flex-none rounded-full bg-[#F2C94C] md:size-10 md:bg-[#DADADA]" />
      <div className="flex flex-1 flex-col md:flex-none">
        <a href={ROUTES.artist} className="font-title text-base font-medium">
          {SONG.artist} <span className="text-[#EB5CBB]">●</span>
        </a>
        <span className="text-[13px] text-base-500 md:text-xs">{SONG.followers}</span>
      </div>
      <button
        aria-label="Notify me"
        className="flex size-11 items-center justify-center rounded-md border border-line bg-white md:ml-5 md:size-8"
      >
        <span className="md:hidden">
          <Icon d={SONG_ICONS.bell} size={18} stroke="#262626" strokeWidth={2} />
        </span>
        <span className="hidden md:inline">
          <Icon d={SONG_ICONS.bell} size={14} stroke="#262626" strokeWidth={2} />
        </span>
      </button>
      <button className="font-title h-11 rounded-md bg-[#262626] px-[18px] text-sm font-medium text-white md:h-8 md:px-3.5">
        Follow
      </button>
    </div>
  );
}
