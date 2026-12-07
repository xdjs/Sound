import { ARTISTS_BACKED } from "@/lib/fixtures/collector";
import { ROUTES } from "@/lib/routes";
import FilterButtons from "./FilterButtons";

// Artists this collector has backed, with how many of their sounds they hold.
export default function ArtistsBacked() {
  return (
    <section className="flex flex-col gap-3 md:flex-[1_1_320px]">
      <h2 className="font-title m-0 text-[22px] font-medium">Artists backed</h2>
      <FilterButtons labels={["Top", "Earliest"]} />
      {ARTISTS_BACKED.map((a) => (
        <a key={a.name} href={ROUTES.artist} className="flex min-h-12 items-center gap-3 md:min-h-0 md:py-1.5">
          <span className="size-9 flex-none rounded-full" style={{ background: a.color }} />
          <span className="flex-1 text-[15px] font-medium md:text-[14px]">{a.name}</span>
          <span className="text-[13px] text-base-500">
            {a.collected}
            <span className="hidden md:inline"> collected</span>
          </span>
        </a>
      ))}
    </section>
  );
}
