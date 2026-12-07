import PlayIcon from "@/components/home/PlayIcon";
import HeroSearch from "@/components/shell/HeroSearch";
import { SONG, WAVEFORM } from "@/lib/fixtures/song";
import { ROUTES } from "@/lib/routes";
import GetNotifiedButton from "./GetNotifiedButton";
import ReleaseCountdown from "./ReleaseCountdown";

// Desktop hero: tinted band with search, title, countdown, cover and a full-width waveform.
export default function SongHero() {
  return (
    <section
      aria-label="Release"
      className="relative hidden flex-col gap-6 overflow-hidden bg-[#1E3B28] px-6 pt-6 text-white md:flex"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: "radial-gradient(60% 80% at 75% 40%,rgba(255,255,255,.14),rgba(255,255,255,0))" }}
      />

      <HeroSearch className="relative" />

      <div className="relative flex flex-wrap-reverse items-center justify-between gap-8 pb-6">
        <div className="flex flex-[1_1_420px] flex-col gap-6">
          <div className="flex items-start gap-4">
            <button
              aria-label="Play"
              className="flex size-[76px] flex-none items-center justify-center rounded-md bg-white/25"
            >
              <PlayIcon width={24} height={28} />
            </button>
            <div className="flex min-w-0 flex-col gap-1.5">
              <h1 className="font-title m-0 text-5xl leading-[54px] font-medium">{SONG.title}</h1>
              <span className="flex items-center gap-1.5 text-sm text-white/50">
                <span className="size-5 rounded-full bg-[#DADADA]" />
                <a href={ROUTES.artist} className="text-white">
                  {SONG.artist}
                </a>
                • {SONG.duration}
              </span>
            </div>
          </div>
          <ReleaseCountdown />
          <div>
            <GetNotifiedButton />
          </div>
        </div>
        <span className="mr-4 size-64 flex-none rounded-lg" style={{ background: SONG.coverColor }} />
      </div>

      <div
        role="img"
        aria-label="Waveform"
        className="relative -mx-6 flex h-12 items-end gap-0.5 overflow-hidden px-6"
      >
        {WAVEFORM.map((h, i) => (
          <span key={i} className="w-[3px] flex-none bg-white/45" style={{ height: h }} />
        ))}
      </div>
    </section>
  );
}
