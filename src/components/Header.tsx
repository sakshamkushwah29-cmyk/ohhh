"use client";

interface HeaderProps {
  activeTab: string;
}

const tabLabels: Record<string, string> = {
  dashboard: "Dashboard",
  chat: "Chat with AI",
  engineering: "Engineering",
  marketing: "Marketing",
  sales: "Sales",
  operations: "Operations",
  finance: "Finance",
};

export default function Header({ activeTab }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/[0.04] bg-[#050508]/70 px-6 backdrop-blur-2xl">
      <div>
        <h2 className="text-sm font-semibold tracking-tight">{tabLabels[activeTab] || "Dashboard"}</h2>
      </div>
      <div className="flex items-center gap-3">
        <button className="btn-press group relative flex items-center gap-2 rounded-full bg-teal-600 py-2 pl-4 pr-2 text-xs font-semibold shadow-lg shadow-teal-600/25 transition-shadow duration-200 hover:shadow-xl hover:shadow-teal-600/40">
          <span>✨ New Task</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15 text-[9px] transition-transform duration-200 group-hover:translate-x-0.5">+</span>
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.06] bg-white/[0.02] text-xs text-white/40 transition-all duration-150 hover:bg-white/[0.05] hover:text-white/60">
          🔔
        </button>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-teal-600/30">
          <span className="text-[10px] font-semibold">P</span>
        </div>
      </div>
    </header>
  );
}
