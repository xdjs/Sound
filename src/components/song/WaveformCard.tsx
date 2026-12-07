import { WAVEFORM_MOBILE } from "@/lib/fixtures/song";

// Mobile only: the desktop waveform runs along the bottom of the hero instead.
export default function WaveformCard() {
  return (
    <div
      role="img"
      aria-label="Waveform"
      className="flex h-24 items-center gap-0.5 overflow-hidden rounded-xl bg-base-200 px-3 py-4 md:hidden"
    >
      {WAVEFORM_MOBILE.map((h, i) => (
        <span key={i} className="w-0.5 flex-none rounded-[1px] bg-[#BDBDBD]" style={{ height: h }} />
      ))}
    </div>
  );
}
