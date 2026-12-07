import MobileTopBar from "@/components/shell/MobileTopBar";

// Dark banner; on mobile it also carries the top bar.
export default function CollectorBanner() {
  return (
    <div className="flex h-[200px] flex-col bg-[linear-gradient(180deg,#0F0F0F,#262626)] p-4 md:h-[180px] md:p-0">
      <MobileTopBar inverted />
    </div>
  );
}
