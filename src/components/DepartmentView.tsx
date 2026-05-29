export default function DepartmentView({ department }: { department: string }) {
  const deptIcons: Record<string, string> = {
    engineering: "💻",
    marketing: "📢",
    sales: "🤝",
    operations: "⚙️",
    design: "🎨",
    finance: "💰",
  };

  return (
    <div className="flex flex-1 items-center justify-center px-6 py-20">
      <div className="card-shell max-w-md">
        <div className="card-core p-12 text-center">
          <span className="mb-4 block text-5xl">{deptIcons[department] || "🏗️"}</span>
          <h2 className="mb-2 text-lg font-semibold capitalize">{department}</h2>
          <p className="text-xs text-white/30">This department is being set up. Your AI agent will be ready soon.</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/[0.06] bg-white/[0.02] px-4 py-1.5 text-[10px] uppercase tracking-[0.15em] text-white/25">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400/60" />
            Coming Soon
          </div>
        </div>
      </div>
    </div>
  );
}
