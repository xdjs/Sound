const KINDS = ["Sounds", "Artists", "Collectors"];

// Desktop: chart categories as pill buttons, Sounds active.
export default function ChartKinds() {
  return (
    <div className="hidden gap-2 md:flex">
      {KINDS.map((kind, i) => (
        <button
          key={kind}
          aria-pressed={i === 0}
          className={`h-9 rounded-lg px-4 text-sm ${i === 0 ? "bg-[#262626] text-white" : "bg-base-200 text-[#262626]"}`}
        >
          {kind}
        </button>
      ))}
    </div>
  );
}
