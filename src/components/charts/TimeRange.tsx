"use client";

import { useState } from "react";
import { TIME_RANGES } from "@/lib/fixtures/charts";

// 7d / 30d / All Time selector; the active option sits on white.
export default function TimeRange() {
  const [active, setActive] = useState<string>(TIME_RANGES[0]);
  return (
    <ul aria-label="Time range" className="-mr-2 flex items-start md:mr-0 md:ml-auto">
      {TIME_RANGES.map((range) => (
        <li key={range}>
          <button
            aria-pressed={range === active}
            onClick={() => setActive(range)}
            className={`font-title ml-2 rounded-lg px-2 pt-2.5 pb-2 text-sm leading-[18px] font-medium md:px-2.5 md:pt-3 md:pb-3.5 ${
              range === active ? "bg-white text-base-800" : "bg-transparent text-base-500"
            }`}
          >
            {range}
          </button>
        </li>
      ))}
    </ul>
  );
}
