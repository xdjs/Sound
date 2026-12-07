import { CONTRACT, CONTRACT_MOBILE } from "@/lib/fixtures/song";
import SongSectionHeader from "./SongSectionHeader";

// Label/value rows. Mobile uses shorter labels and rules above each row.
export default function ContractDetails() {
  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <SongSectionHeader
        title="Contract Details"
        mobileTitle="Contract details"
        subtitle="View details of the contracts for this release."
      />
      <dl className="m-0 flex flex-col gap-1 md:hidden">
        {CONTRACT_MOBILE.map((row) => (
          <div key={row.label} className="flex justify-between border-t border-hairline py-3.5 text-sm">
            <dt className="text-[11px] tracking-[0.48px] text-base-500">{row.label}</dt>
            <dd className="m-0 font-medium">{row.value}</dd>
          </div>
        ))}
      </dl>
      <dl className="m-0 hidden md:block">
        {CONTRACT.map((row) => (
          <div key={row.label} className="flex justify-between border-b border-line py-3">
            <dt className="text-[11px] tracking-[0.3px] text-base-500">{row.label}</dt>
            <dd className="m-0 text-[13px] font-semibold">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
