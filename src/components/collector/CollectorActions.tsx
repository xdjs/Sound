// "More" and "Follow" buttons beside the avatar.
export default function CollectorActions() {
  return (
    <div className="flex gap-2 md:gap-2.5 md:pb-1.5">
      <button
        aria-label="More"
        className="flex size-11 items-center justify-center rounded-md border border-line bg-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="#262626" aria-hidden="true">
          <circle cx="5" cy="12" r="1.8" />
          <circle cx="12" cy="12" r="1.8" />
          <circle cx="19" cy="12" r="1.8" />
        </svg>
      </button>
      <button className="font-title h-11 rounded-md bg-[#262626] px-6 text-[14px] font-medium text-white md:px-7">
        Follow
      </button>
    </div>
  );
}
