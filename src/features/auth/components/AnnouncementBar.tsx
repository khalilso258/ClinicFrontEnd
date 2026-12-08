// src/features/auth/components/AnnouncementBar.tsx

export function AnnouncementBar() {
  return (
    <div className="pt-4 pb-2 px-4 flex justify-center">
      <div className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 transition backdrop-blur-md px-4 py-1.5 rounded-full text-xs text-white/90 border border-white/10 shadow-sm cursor-pointer">
        <span className="w-4 h-4 rounded-full bg-brand-emerald text-black flex items-center justify-center text-[10px] font-bold">
          ✦
        </span>
        <span>Ask Cliniq AI to triage intakes, schedule appointments, and verify insurance.</span>
        <span className="underline font-medium hover:text-white">Learn more →</span>
      </div>
    </div>
  );
}
