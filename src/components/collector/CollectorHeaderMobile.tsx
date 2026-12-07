import { COLLECTOR } from "@/lib/fixtures/collector";
import CollectorActions from "./CollectorActions";
import TopCollectorStamp from "./TopCollectorStamp";

// Mobile: avatar and actions over the banner edge, then name, address and rank stamp.
export default function CollectorHeaderMobile() {
  return (
    <div className="flex flex-col gap-5 md:hidden">
      <div className="-mt-12 flex items-end justify-between">
        <span className="size-[102px] rounded-xl border-[3px] border-white bg-base-900 shadow-[0_8px_20px_rgba(0,0,0,.15)]" />
        <CollectorActions />
      </div>
      <div className="flex items-start gap-0.5">
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h1 className="font-title m-0 text-[22px] leading-[26px] font-medium text-black">{COLLECTOR.name}</h1>
          <span className="font-mono text-[13px] font-medium text-base-500">{COLLECTOR.address}</span>
        </div>
        <TopCollectorStamp />
      </div>
    </div>
  );
}
