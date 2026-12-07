import Icon from "@/components/shell/Icon";
import { ICONS } from "@/lib/fixtures/icons";
import { SONG_ICONS } from "@/lib/fixtures/song";

const BUTTON =
  "font-title flex h-9 items-center gap-1.5 rounded-md border border-line bg-white px-3 text-sm font-medium text-[#262626]";

// Desktop: bordered Like and Share buttons, then a dots menu.
export default function SongActions() {
  return (
    <div className="hidden items-center gap-2 md:flex">
      <button className={BUTTON}>
        <Icon d={ICONS.heart} size={14} stroke="#262626" strokeWidth={2} />
        Like
      </button>
      <button className={BUTTON}>
        <Icon d={SONG_ICONS.share} size={14} stroke="#262626" strokeWidth={2} />
        Share
      </button>
      <button aria-label="More" className="flex size-9 items-center justify-center">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#737373" aria-hidden="true">
          <circle cx="5" cy="12" r="1.6" />
          <circle cx="12" cy="12" r="1.6" />
          <circle cx="19" cy="12" r="1.6" />
        </svg>
      </button>
    </div>
  );
}
