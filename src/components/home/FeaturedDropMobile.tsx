import { FEATURED } from "@/lib/fixtures/home";
import PlayIcon from "./PlayIcon";

// Mobile hero: full-width cover with title over it, collectors bar underneath.
export default function FeaturedDropMobile() {
  const [first, second, third] = FEATURED.topCollectors;
  return (
    <section aria-label="Featured" className="overflow-hidden rounded-2xl bg-base-900 text-[#F5F5F5] md:hidden">
      <div className="relative h-[358px]" style={{ background: FEATURED.coverColor }}>
        <div
          className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4"
          style={{ background: "linear-gradient(0deg,rgba(15,15,15,.85),rgba(15,15,15,0))" }}
        >
          <button
            aria-label="Play"
            className="flex size-10 flex-none items-center justify-center rounded-md bg-white"
          >
            <PlayIcon width={14} height={16} />
          </button>
          <div className="flex flex-col gap-0.5">
            <span className="font-title text-xl font-medium">{FEATURED.title}</span>
            <span className="text-[13px] text-[#D4D4D4]">
              {FEATURED.artist} · {FEATURED.minted.toLowerCase()}
            </span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2.5 px-4 py-3.5">
        <div className="flex flex-none">
          {[first, second, third].map((c, i) => (
            <span
              key={c.rank}
              className={`size-6 rounded-full border-2 border-base-900 ${i ? "-ml-2" : ""}`}
              style={{ background: c.color }}
            />
          ))}
        </div>
        <span className="flex-1 text-xs leading-[1.35] text-[#D4D4D4]">
          <b className="text-white">{first.name}</b>, <b className="text-white">{second.name}</b> and{" "}
          <b className="text-white">{FEATURED.othersMinted}</b> others minted
        </span>
        <button className="collect-gradient font-title h-9 flex-none rounded-md px-2.5 text-base font-medium text-white">
          Collect
        </button>
      </div>
    </section>
  );
}
