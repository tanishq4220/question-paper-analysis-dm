import { ReactNode } from "react";
import { BookOpen } from "lucide-react";

interface FormulaCardProps {
  concept: string;
  formula: string;
  input: string | ReactNode;
  calculation: string | ReactNode;
  result: string | number | ReactNode;
  interpretation: string;
  symbol?: string;
}

export default function FormulaCard({
  concept,
  formula,
  input,
  calculation,
  result,
  interpretation,
  symbol
}: FormulaCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs my-3">
      {/* Header */}
      <div className="bg-slate-900 text-white px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-blue-400" />
          <span className="text-xs font-bold tracking-wide uppercase">
            Mathematical Derivation: {concept}
          </span>
        </div>
        {symbol && (
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30 font-bold">
            {symbol}
          </span>
        )}
      </div>

      <div className="p-4 space-y-3 text-xs">
        {/* Formula */}
        <div className="bg-blue-50/70 border border-blue-200/80 rounded-lg p-3">
          <div className="text-[10px] font-bold text-blue-900 uppercase tracking-wider mb-1">
            General Discrete Formula
          </div>
          <div className="text-sm font-bold font-mono text-blue-950">
            {formula}
          </div>
        </div>

        {/* Input & Calculation Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Input Parameters
            </div>
            <div className="font-mono text-slate-800 text-[11px] leading-relaxed">
              {input}
            </div>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
            <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Step-by-Step Evaluation
            </div>
            <div className="font-mono text-slate-800 text-[11px] leading-relaxed">
              {calculation}
            </div>
          </div>
        </div>

        {/* Result & Interpretation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div>
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
              Calculated Value
            </span>
            <span className="text-lg font-black font-mono text-slate-900">
              {result}
            </span>
          </div>

          <div className="sm:max-w-[70%] bg-emerald-50/70 border border-emerald-200/70 rounded-md p-2 text-emerald-900 text-[11px] leading-relaxed">
            <span className="font-bold">Interpretation: </span>
            {interpretation}
          </div>
        </div>
      </div>
    </div>
  );
}
