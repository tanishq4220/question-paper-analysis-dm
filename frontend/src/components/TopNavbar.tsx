"use client";

import { useState } from "react";
import { Database, Sparkles, CheckCircle2, RefreshCw, FileText } from "lucide-react";
import { api } from "@/lib/api";
import Link from "next/link";

interface TopNavbarProps {
  title?: string;
  subtitle?: string;
  onRefresh?: () => void;
}

export default function TopNavbar({ 
  title = "Question Paper Intelligence", 
  subtitle = "Discrete Mathematical analysis of historical examination patterns.",
  onRefresh
}: TopNavbarProps) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const handleSeedDemo = async () => {
    try {
      setLoading(true);
      await api.seedDemo();
      setMsg("Demo Dataset Loaded (5 Papers, 125 Questions)");
      setTimeout(() => setMsg(null), 4000);
      if (onRefresh) onRefresh();
      window.location.reload();
    } catch (e: any) {
      alert("Failed to load demo dataset. Make sure the backend server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-3.5 flex items-center justify-between shadow-xs">
      <div>
        <h1 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
          {title}
        </h1>
        <p className="text-xs text-slate-500 font-normal mt-0.5">{subtitle}</p>
      </div>

      <div className="flex items-center gap-3">
        {msg && (
          <div className="flex items-center gap-1.5 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md animate-fade-in font-medium">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span>{msg}</span>
          </div>
        )}

        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md font-mono">
          <Database className="w-3 h-3 text-blue-600" />
          <span>SQLite Engine Connected</span>
        </div>

        <button
          onClick={handleSeedDemo}
          disabled={loading}
          className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 rounded-md text-xs font-semibold transition-colors disabled:opacity-50 cursor-pointer shadow-2xs"
          title="Reset & populate 5 years of exam papers (2022-2026)"
        >
          {loading ? (
            <RefreshCw className="w-3.5 h-3.5 animate-spin text-blue-600" />
          ) : (
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
          )}
          <span>{loading ? "Seeding..." : "Load Demo Dataset"}</span>
        </button>

        <Link
          href="/reports"
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold transition-colors shadow-xs"
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Project Report</span>
        </Link>
      </div>
    </header>
  );
}
