import { DESCRIPTION, DESCRIPTION_FULL } from "@/lib/fixtures/song";
import ArtistRow from "./ArtistRow";

// Artist row and description. Mobile shows the whole description, no Read more.
export default function BehindTheMusic() {
  return (
    <section aria-label="Behind the music" className="flex flex-col gap-5">
      <h2 className="font-title m-0 hidden text-[28px] leading-[34px] font-medium text-ink md:block">
        Behind the music
      </h2>
      <ArtistRow />
      <div className="text-base leading-[26px] whitespace-pre-wrap md:hidden">{DESCRIPTION_FULL.join("\n\n")}</div>
      {DESCRIPTION.map((p) => (
        <p key={p} className="m-0 hidden text-base leading-[26px] whitespace-pre-line md:block">
          {p}
        </p>
      ))}
    </section>
  );
}
