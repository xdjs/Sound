import { COLLECT } from "@/lib/fixtures/song";

// Desktop sidebar: price and editions, Collect disabled until the drop opens.
export default function CollectPanel() {
  return (
    <aside
      aria-label="Collect"
      className="hidden min-h-[200px] max-w-[393px] flex-[1_1_320px] flex-col gap-3 rounded-lg bg-base-200 p-5 md:flex"
    >
      <span className="text-xs tracking-[0.48px] text-base-500">{COLLECT.opens}</span>
      <div className="flex justify-between text-sm">
        <span className="text-base-500">Price</span>
        <span className="font-semibold">{COLLECT.price}</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-base-500">Editions</span>
        <span className="font-semibold">{COLLECT.editions}</span>
      </div>
      <button
        disabled
        className="collect-gradient font-title h-11 rounded-md text-base font-medium text-white opacity-45"
      >
        Collect
      </button>
    </aside>
  );
}
