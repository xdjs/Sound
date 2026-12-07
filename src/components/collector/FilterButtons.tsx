// A row of filter pills; the first is the selected one.
export default function FilterButtons({ labels }: { labels: string[] }) {
  return (
    <div className="flex gap-2">
      {labels.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === 0}
          className={`h-10 rounded-lg px-4 text-[14px] md:h-9 ${
            i === 0 ? "bg-[#262626] text-white" : "bg-[#F5F5F5] text-[#262626]"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
