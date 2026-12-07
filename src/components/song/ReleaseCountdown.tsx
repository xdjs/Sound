import { Fragment } from "react";
import { RELEASE_PARTY } from "@/lib/fixtures/song";

// Seven-cell grid: four values and three colons. Units show on desktop only.
export default function ReleaseCountdown() {
  const cells = RELEASE_PARTY.countdown;
  return (
    <div
      role="timer"
      aria-label={RELEASE_PARTY.label}
      className="flex flex-col items-center gap-4 text-white md:mb-2.5 md:items-start md:gap-5"
    >
      <span className="text-xs leading-[14px] tracking-[0.48px] uppercase">
        Release Party<span className="hidden md:inline"> Begins...</span>
      </span>
      <div className="grid h-7 grid-cols-[repeat(7,26px)] items-center text-center font-mono font-medium md:h-12 md:grid-cols-[repeat(7,32px)] md:items-stretch md:font-normal">
        {cells.map((cell, i) => (
          <Fragment key={cell.unit}>
            <span className="flex flex-col items-center gap-1.5">
              <span className="text-[22px] leading-[22px] tracking-[-1px] whitespace-nowrap md:text-[28px] md:leading-7">
                {cell.value}
              </span>
              <span className="hidden font-sans text-[11px] leading-[14px] font-semibold uppercase md:block">
                {cell.unit}
              </span>
            </span>
            {i < cells.length - 1 && (
              <span aria-hidden="true" className="text-[28px] leading-7 font-normal">
                :
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
