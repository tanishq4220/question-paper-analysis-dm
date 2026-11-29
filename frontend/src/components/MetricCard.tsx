import { ReactNode } from "react";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  mathSymbol?: string;
  badge?: string;
  trend?: string;
  variant?: "blue" | "purple" | "emerald" | "amber" | "slate";
}

export default function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  mathSymbol,
  badge,
  trend,
  variant = "slate"
}: MetricCardProps) {
  const variantStyles = {
    blue: "border-blue-200 bg-white hover:border-blue-300",
    purple: "border-purple-200 bg-white hover:border-purple-300",
    emerald: "border-emerald-200 bg-white hover:border-emerald-300",
    amber: "border-amber-200 bg-white hover:border-amber-300",
    slate: "border-slate-200 bg-white hover:border-slate-300"
  };

  const iconStyles = {
    blue: "bg-blue-50 text-blue-600 border-blue-200",
    purple: "bg-purple-50 text-purple-600 border-purple-200",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-200",
    amber: "bg-amber-50 text-amber-600 border-amber-200",
    slate: "bg-slate-50 text-slate-700 border-slate-200"
  };

  return (
    <div className={`p-4 rounded-xl border transition-all shadow-xs ${variantStyles[variant]}`}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          {title}
        </span>
        <div className="flex items-center gap-1.5">
          {mathSymbol && (
            <span className="font-mono text-xs font-bold text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
              {mathSymbol}
            </span>
          )}
          {Icon && (
            <div className={`w-7 h-7 rounded-md border flex items-center justify-center ${iconStyles[variant]}`}>
              <Icon className="w-4 h-4" />
            </div>
          )}
        </div>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-2xl font-black tracking-tight text-slate-900 font-mono">
          {value}
        </span>
        {badge && (
          <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            {badge}
          </span>
        )}
      </div>

      {subtitle && (
        <p className="text-[11px] text-slate-500 mt-1 leading-normal">
          {subtitle}
        </p>
      )}

      {trend && (
        <div className="text-[10px] font-medium text-emerald-700 mt-2 flex items-center gap-1">
          <span>{trend}</span>
        </div>
      )}
    </div>
  );
}
