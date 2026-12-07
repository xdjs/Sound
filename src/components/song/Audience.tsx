import SongSectionHeader from "./SongSectionHeader";

// Empty audience: placeholder seats behind a "be the first" card.
export default function Audience() {
  return (
    <section className="flex flex-col gap-3 md:gap-4">
      <SongSectionHeader
        title="Audience"
        subtitle="Claim a permanent seat in the audience by collecting this song."
        mobileSubtitle="Claim your spot in the front row."
      />

      {/* Mobile: nine seats */}
      <div className="relative grid grid-cols-3 gap-2.5 md:hidden">
        {Array.from({ length: 9 }, (_, i) => (
          <span key={i} className="h-24 rounded-xl bg-base-200" />
        ))}
        <div className="absolute inset-x-6 top-14 flex flex-col gap-1.5 rounded-xl bg-white p-6 text-center shadow-[0_8px_28px_rgba(0,0,0,.12)]">
          <span className="font-title text-base font-medium">Be the first in the audience</span>
          <span className="text-[13px] text-base-500">Seats open when the release party starts.</span>
        </div>
      </div>

      {/* Desktop: three front-row seats over six smaller ones */}
      <div className="relative hidden grid-cols-3 gap-3 md:grid">
        {Array.from({ length: 3 }, (_, i) => (
          <span key={i} className="h-[162px] rounded-lg bg-base-200" />
        ))}
        <div className="col-span-full grid grid-cols-6 gap-3">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="h-[76px] rounded-lg bg-base-100" />
          ))}
        </div>
        <div className="absolute top-1/2 left-1/2 w-[296px] -translate-x-1/2 -translate-y-1/2 rounded bg-white px-5 py-7 text-center text-[13px] font-semibold shadow-[0_4px_24px_rgba(0,0,0,.12)]">
          Be the first one to join the audience for this song
        </div>
      </div>
    </section>
  );
}
