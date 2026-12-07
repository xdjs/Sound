import { FEATURED } from "@/lib/fixtures/home";
import { ROUTES } from "@/lib/routes";
import PlayIcon from "./PlayIcon";

// Desktop hero: the cover fills the right of the card, top five collectors beside it.
export default function FeaturedDrop() {
  return (
    <section
      aria-label="Featured"
      className="relative hidden min-h-[426px] flex-wrap items-center gap-8 overflow-hidden rounded-2xl bg-base-900 p-10 text-white md:flex"
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-[70%]"
        style={{ background: FEATURED.coverColor }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg,#0F0F0F 30%,rgba(15,15,15,.35) 70%,rgba(15,15,15,.6))",
        }}
      />

      <div className="relative flex flex-[1_1_420px] flex-col gap-7">
        <div className="flex items-start gap-4">
          <button
            aria-label="Play"
            className="flex size-[76px] flex-none items-center justify-center rounded-md bg-white"
          >
            <PlayIcon width={24} height={28} />
          </button>
          <div className="flex min-w-0 flex-col gap-2.5">
            <a href={ROUTES.song} className="font-title text-5xl leading-[54px] font-medium text-white">
              {FEATURED.title}
            </a>
            <span className="text-xs whitespace-pre text-[#E6E6E6]">
              {`${FEATURED.artist}  •  ${FEATURED.mints}  •  ${FEATURED.minted}`}
            </span>
          </div>
        </div>
        <div>
          <button className="collect-gradient font-title h-11 rounded-md px-[21px] text-base font-medium text-white">
            Collect Now
          </button>
        </div>
      </div>

      <ol className="relative flex flex-[0_1_220px] flex-col gap-3">
        {FEATURED.topCollectors.map((c) => (
          <li key={c.rank} className="flex items-center justify-end gap-3">
            <span className="flex flex-col items-end">
              <span className="font-title text-[13px] leading-[17px] font-medium">{c.name}</span>
              <span className="text-[11px] leading-[14px]">{c.editions} editions</span>
            </span>
            <span className="relative size-11 flex-none rounded-full" style={{ background: c.color }}>
              <span className="absolute -top-1 -right-1 text-xs font-semibold">{c.rank}</span>
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
