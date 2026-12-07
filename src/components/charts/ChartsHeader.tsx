import MobileTopBar from "@/components/shell/MobileTopBar";

// Mobile top bar (wordmark + menu), desktop search, and the page title (visible on desktop only).
export default function ChartsHeader() {
  return (
    <>
      <MobileTopBar />
      <label className="hidden md:flex">
        <span className="sr-only">Search</span>
        <input
          placeholder="Search for anything"
          className="h-10 flex-1 rounded-lg border border-line px-4 text-sm"
        />
      </label>
      <h1 className="font-title sr-only m-0 text-4xl font-medium md:not-sr-only">Charts</h1>
    </>
  );
}
