import { COLLECTOR } from "@/lib/fixtures/collector";

// Mobile rank stamp: "TOP COLLECTOR" set on a circle inside a dotted ring.
export default function TopCollectorStamp() {
  return (
    <div
      role="img"
      aria-label={`Top collector, ranked ${COLLECTOR.rank}th`}
      className="relative size-[62px] flex-none drop-shadow-[0_6px_10px_rgba(0,0,0,.18)]"
    >
      <svg width="62" height="62" viewBox="0 0 62 62" aria-hidden="true">
        <defs>
          <path id="tcRing" d="M31 31m-24 0a24 24 0 1 1 48 0a24 24 0 1 1 -48 0" />
        </defs>
        <circle cx="31" cy="31" r="30" fill="#FFF" stroke="#A3A3A3" strokeWidth="1" strokeDasharray="1.5 1.5" />
        <text fontFamily="Inter, sans-serif" fontSize="5.4" fontWeight="600" letterSpacing="0.6" fill="#0E1213">
          <textPath href="#tcRing">TOP COLLECTOR · TOP COLLECTOR ·</textPath>
        </text>
        <path d="M50 24a20 20 0 0 1-12 25" fill="none" stroke="#0E1213" strokeWidth="0.8" />
      </svg>
      <span className="absolute inset-x-0 top-[22px] text-center text-[15px] leading-[18px] text-ink">
        {COLLECTOR.rank}
        <sup className="static ml-[3px] align-[8px] text-[7px] leading-[inherit]">th</sup>
      </span>
    </div>
  );
}
