"use client";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: "dashboard", icon: "📊", label: "Dashboard" },
  { id: "chat", icon: "🧠", label: "Chat with AI" },
  { id: "engineering", icon: "💻", label: "Engineering" },
  { id: "marketing", icon: "📢", label: "Marketing" },
  { id: "sales", icon: "🤝", label: "Sales" },
  { id: "operations", icon: "⚙️", label: "Operations" },
  { id: "finance", icon: "💰", label: "Finance" },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-72 flex-col border-r border-white/[0.04] bg-[#08090e]">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-teal-600 text-sm font-bold shadow-lg shadow-teal-600/25">
          S
        </div>
        <span className="text-base font-semibold tracking-tight">
          Super Cofounder
        </span>
      </div>

      {/* Divider */}
      <div className="mx-4 h-px bg-white/[0.04]" />

      {/* Navigation */}
      <nav className="flex-1 space-y-0.5 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`btn-press flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-teal-500/[0.1] text-white shadow-[inset_0_1px_1px_rgba(13,148,136,0.15)]"
                  : "text-white/40 hover:bg-white/[0.03] hover:text-white/70"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}
            >
              <span className="text-base">{item.icon}</span>
              <span>{item.label}</span>
              {isActive && (
                <span className="ml-auto h-1.5 w-1.5 rounded-full bg-teal-400 shadow-[0_0_6px] shadow-teal-400/60" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Divider */}
      <div className="mx-4 h-px bg-white/[0.04]" />

      {/* Usage / Pro Plan */}
      <div className="p-4">
        <div className="card-shell">
          <div className="card-core p-4">
            <div className="mb-2.5 flex items-center justify-between">
              <span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-white/30">Pro Plan</span>
              <span className="text-[10px] font-medium text-teal-400">67%</span>
            </div>
            <div className="h-1 overflow-hidden rounded-full bg-white/[0.06]">
              <div
                className="h-full rounded-full bg-teal-500 shadow-[0_0_8px] shadow-teal-500/40"
                style={{ width: "67%", transition: "width 600ms cubic-bezier(0.23, 1, 0.32, 1)" }}
              />
            </div>
            <p className="mt-2 text-[10px] text-white/20">3,350 / 5,000 tasks used</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
