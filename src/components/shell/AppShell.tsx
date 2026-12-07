import MobileTabBar from "./MobileTabBar";
import PlayerBar from "./PlayerBar";
import Sidebar from "./Sidebar";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="min-w-0 flex-1 pb-[150px] md:pb-[96px]">{children}</div>
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-white">
        <PlayerBar />
        <MobileTabBar />
      </div>
    </div>
  );
}
