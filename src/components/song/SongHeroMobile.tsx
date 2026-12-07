import Icon from "@/components/shell/Icon";
import Wordmark from "@/components/shell/Wordmark";
import { ICONS } from "@/lib/fixtures/icons";
import { SONG } from "@/lib/fixtures/song";
import { ROUTES } from "@/lib/routes";
import GetNotifiedButton from "./GetNotifiedButton";
import ReleaseCountdown from "./ReleaseCountdown";

// Mobile hero: the countdown sits on the cover, title and artist centred underneath.
export default function SongHeroMobile() {
  return (
    <section
      aria-label="Release"
      className="flex flex-col items-center gap-[18px] bg-[#1F3B27] px-4 pt-4 pb-7 text-[#F5F5F5] md:hidden"
    >
      <div className="flex items-center justify-between self-stretch">
        <Wordmark inverted />
        <button aria-label="Menu" className="flex size-11 items-center justify-center">
          <Icon d={ICONS.menu} size={22} stroke="#FFF" strokeWidth={2} />
        </button>
      </div>
      <div
        className="flex size-[264px] flex-col items-center justify-center gap-3 rounded-xl shadow-[0_12px_32px_rgba(0,0,0,.35)]"
        style={{ background: SONG.coverColor }}
      >
        <ReleaseCountdown />
        <GetNotifiedButton />
      </div>
      <h1 className="font-title m-0 text-center text-[30px] leading-[normal] font-medium">{SONG.title}</h1>
      <div className="text-[13px] text-[#D4D4D4]">
        <a href={ROUTES.artist} className="font-medium text-white">
          {SONG.artist}
        </a>{" "}
        · {SONG.durationShort}
      </div>
    </section>
  );
}
