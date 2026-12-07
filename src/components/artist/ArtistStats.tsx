import { ARTIST, SOCIALS } from "@/lib/fixtures/artist";

// Counts, bio and socials: stacked on mobile, one wrapping row on desktop.
export default function ArtistStats() {
  const stats = [
    { value: ARTIST.sounds, label: "Sounds" },
    { value: ARTIST.collectors, label: "Collectors" },
  ];
  return (
    <div className="flex flex-col gap-[22px] md:flex-row md:flex-wrap md:items-baseline md:gap-10">
      <div className="flex items-baseline gap-7 md:gap-10">
        {stats.map((s) => (
          <div key={s.label}>
            <span className="font-title text-[40px] leading-none font-medium md:text-[52px]">{s.value}</span>{" "}
            <span className="text-[15px] text-base-500 md:text-base">{s.label}</span>
          </div>
        ))}
      </div>
      <p className="m-0 text-[15px] text-base-600 md:flex-[1_1_280px]">{ARTIST.bio}</p>
      <div className="flex gap-1.5">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href="#"
            aria-label={s.label}
            className="flex size-11 items-center justify-center rounded-full bg-base-200 text-xs font-semibold"
          >
            {s.short}
          </a>
        ))}
      </div>
    </div>
  );
}
