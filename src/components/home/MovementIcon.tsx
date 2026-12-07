import type { Movement } from "@/lib/fixtures/home";

const STYLES: Record<Movement, { label: string; bg: string; path: string }> = {
  same: { label: "No change", bg: "none", path: "M2 6h8" },
  up: { label: "Up", bg: "#34D399", path: "M6 9V3M3.5 5.5L6 3l2.5 2.5" },
  down: { label: "Down", bg: "#EF4444", path: "M6 3v6M3.5 6.5L6 9l2.5-2.5" },
};

export default function MovementIcon({ movement }: { movement: Movement }) {
  const s = STYLES[movement];
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" role="img" aria-label={s.label}>
      <circle cx="6" cy="6" r="6" fill={s.bg} />
      <path
        d={s.path}
        fill="none"
        stroke={movement === "same" ? "#A3A3A3" : "#0E1213"}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
