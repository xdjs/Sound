import { ARTIST_COLLECTORS } from "@/lib/fixtures/artist";
import { ROUTES } from "@/lib/routes";

// Ranked collectors with Top / Earliest filters; a sidebar column on desktop.
export default function ArtistCollectors() {
  return (
    <aside aria-label="Collectors" className="flex flex-col gap-3 md:flex-[1_1_280px] md:gap-3.5">
      <h2 className="font-title m-0 text-[22px] font-medium">Collectors</h2>
      <div className="flex gap-2">
        {["Top", "Earliest"].map((label, i) => (
          <button
            key={label}
            aria-pressed={i === 0}
            className={`h-10 rounded-lg px-[18px] text-[15px] md:h-9 md:px-4 md:text-sm ${
              i === 0 ? "bg-[#262626] text-white" : "bg-base-200 text-[#262626]"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {ARTIST_COLLECTORS.map((c) => (
        <a
          key={c.rank}
          href={ROUTES.collector}
          className={`${c.desktopOnly ? "hidden md:flex" : "flex"} min-h-12 items-center gap-3 md:min-h-0 md:py-1.5`}
        >
          <span className="w-[18px] text-[13px] text-base-500 md:w-5">{c.rank}</span>
          <span className="size-9 flex-none rounded-full" style={{ background: c.color }} />
          <span className="flex-1 text-[15px] font-medium md:text-sm">{c.name}</span>
          <span className="text-[13px] text-base-500">
            {c.sounds}
            <span className="hidden md:inline"> sounds</span>
          </span>
        </a>
      ))}
    </aside>
  );
}
