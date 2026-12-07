import { COLLECTOR } from "@/lib/fixtures/collector";
import CollectorActions from "./CollectorActions";
import TopCollectorBadge from "./TopCollectorBadge";

// Desktop: avatar, name and address, rank badge and actions on one row over the banner edge.
export default function CollectorHeader() {
  return (
    <div className="-mt-16 hidden flex-wrap items-end gap-6 md:flex">
      <span className="size-[136px] flex-none rounded-xl border-4 border-white bg-base-900 shadow-[0_8px_24px_rgba(0,0,0,.15)]" />
      <div className="flex flex-[1_1_260px] flex-col gap-1.5 pb-1.5">
        <h1 className="font-title m-0 text-[32px] font-medium">{COLLECTOR.name}</h1>
        <span className="font-mono text-[13px] font-medium text-base-500">
          {COLLECTOR.address} · Joined {COLLECTOR.joined}
        </span>
      </div>
      <TopCollectorBadge />
      <CollectorActions />
    </div>
  );
}
