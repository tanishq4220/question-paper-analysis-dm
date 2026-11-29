"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Upload, 
  BookOpen, 
  Sigma, 
  Network, 
  Calculator, 
  Repeat, 
  TrendingUp, 
  FileText, 
  Settings, 
  Home,
  Binary,
  Layers,
  Hash,
  Share2,
  GitFork
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/", label: "Home Overview", icon: Home, badge: "Start" },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload", label: "Upload Papers", icon: Upload },
  { href: "/questions", label: "Question Explorer", icon: BookOpen },
  { href: "/dm-analysis", label: "Set & Logic Analysis", icon: Sigma, badge: "Unit 1" },
  { href: "/relations", label: "Relations & Matrices", icon: Network, badge: "Unit 2" },
  { href: "/counting", label: "Counting & Simulator", icon: Calculator, badge: "Unit 3" },
  { href: "/modular-arithmetic", label: "Modular Arithmetic", icon: Hash, badge: "Unit 4" },
  { href: "/graph-theory", label: "Graph Theory", icon: Share2, badge: "Unit 5" },
  { href: "/trees", label: "Trees & Networks", icon: GitFork, badge: "Unit 6" },
  { href: "/repetitions", label: "Repetitions & Rewording", icon: Repeat },
  { href: "/trends", label: "Year Trends & Heatmap", icon: TrendingUp },
  { href: "/reports", label: "Project Report", icon: FileText },
  { href: "/settings", label: "Settings & Reset", icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 min-h-screen flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
            <Binary className="w-5 h-5" />
          </div>
          <div>
            <div className="font-bold text-sm tracking-wide text-white flex items-center gap-1.5">
              <span>DM ANALYZER</span>
              <span className="text-[10px] bg-blue-500/20 text-blue-400 font-mono px-1.5 py-0.5 rounded border border-blue-500/30">CP</span>
            </div>
            <div className="text-[11px] text-slate-400 font-medium">Discrete Math Engine</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        <div className="px-3 pb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
          Core Workspaces
        </div>
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-all ${
                isActive
                  ? "bg-blue-600 text-white shadow-sm shadow-blue-600/30 font-semibold"
                  : "text-slate-300 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-800 text-slate-400 border border-slate-700"
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer Course Info */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/50">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Layers className="w-3.5 h-3.5 text-blue-400" />
          <span>Discrete Mathematics CP</span>
        </div>
        <p className="text-[11px] text-slate-400 mt-1 leading-snug">
          Question Paper Analysis System Using Discrete Mathematical Concepts
        </p>
        <div className="mt-2 text-[10px] text-slate-400 font-mono flex items-center justify-between border-t border-slate-800/80 pt-2">
          <span>Units I, II, III Engine</span>
          <span className="text-emerald-400">v1.0 Ready</span>
        </div>
      </div>
    </aside>
  );
}
