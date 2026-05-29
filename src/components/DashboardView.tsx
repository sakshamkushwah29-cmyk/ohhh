"use client";

import { useEffect, useState } from "react";

const departments = [
  { icon: "💻", name: "Engineering", task: "Building authentication module with Supabase", status: "In Progress", color: "bg-teal-400" },
  { icon: "📢", name: "Marketing", task: "Drafting launch announcement for Twitter/X", status: "Queued", color: "bg-amber-400" },
  { icon: "🤝", name: "Sales", task: "Analyzing target customer segments", status: "Completed", color: "bg-emerald-400" },
];

const recentActivity = [
  { dept: "Engineering", action: "Deployed authentication service to staging", time: "2 min ago", icon: "💻" },
  { dept: "Sales", action: "Generated 47 qualified leads from LinkedIn", time: "18 min ago", icon: "🤝" },
  { dept: "Marketing", action: "Published SEO-optimized blog post", time: "1 hour ago", icon: "📢" },
  { dept: "Operations", action: "Configured Razorpay payment gateway", time: "3 hours ago", icon: "⚙️" },
];

export default function DashboardView() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className={`flex-1 px-6 py-8 transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}
      style={{ transitionTimingFunction: "cubic-bezier(0.23, 1, 0.32, 1)" }}>
      <div className="mx-auto max-w-5xl">
        {/* Welcome */}
        <div className="mb-10">
          <h1 className="mb-2 text-2xl font-bold tracking-tight">Welcome back, Founder.</h1>
          <p className="text-sm text-white/35">Here&apos;s what your AI team has been working on.</p>
        </div>

        {/* Department Cards */}
        <div className="mb-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept, i) => (
            <div key={dept.name} className="card-shell stagger-item" style={{ animationDelay: `${i * 70}ms` }}>
              <div className="card-core p-5">
                <div className="mb-3 flex items-center gap-3">
                  <span className="text-lg">{dept.icon}</span>
                  <h3 className="text-sm font-semibold">{dept.name}</h3>
                </div>
                <p className="mb-4 text-xs leading-relaxed text-white/35">{dept.task}</p>
                <div className="flex items-center gap-2">
                  <span className={`h-1.5 w-1.5 rounded-full ${dept.color} shadow-[0_0_4px] shadow-current`} />
                  <span className="text-[10px] font-medium text-white/40">{dept.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="card-shell">
          <div className="card-core p-6">
            <h3 className="mb-5 text-sm font-semibold">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((item, i) => (
                <div
                  key={i}
                  className="stagger-item flex items-start gap-4 border-b border-white/[0.03] pb-4 last:border-0 last:pb-0"
                  style={{ animationDelay: `${(i + 3) * 70}ms` }}
                >
                  <span className="mt-0.5 text-sm">{item.icon}</span>
                  <div className="flex-1">
                    <p className="text-xs text-white/60">{item.action}</p>
                    <div className="mt-1 flex items-center gap-2">
                      <span className="text-[10px] text-white/25">{item.dept}</span>
                      <span className="text-[10px] text-white/15">·</span>
                      <span className="text-[10px] text-white/20">{item.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
