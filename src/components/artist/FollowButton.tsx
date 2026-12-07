// Primary follow action: full-width 48 px on mobile, 44 px beside the name on desktop.
export default function FollowButton({ className = "" }: { className?: string }) {
  return (
    <button
      className={`font-title h-12 rounded-md bg-[#262626] text-base font-medium text-white md:h-11 md:px-7 md:text-sm ${className}`}
    >
      Follow
    </button>
  );
}
