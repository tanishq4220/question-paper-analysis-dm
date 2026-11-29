"use client";

import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Lightbulb } from "lucide-react";

interface WhyThisResultProps {
  concept: string;
  question: string;
  explanation: string;
  formula?: string;
  vivaTip?: string;
}

export default function WhyThisResult({
  concept,
  question,
  explanation,
  formula,
  vivaTip
}: WhyThisResultProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-amber-50/60 border border-amber-200/80 rounded-lg overflow-hidden my-3 transition-all text-xs">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 bg-amber-100/50 hover:bg-amber-100/80 text-left transition-colors cursor-pointer text-amber-950 font-semibold"
      >
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-amber-700 shrink-0" />
          <span className="uppercase tracking-wider text-[11px] font-bold text-amber-900">
            Viva Defence Note:
          </span>
          <span className="font-medium text-slate-800">{question}</span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-amber-800">
          <span>{open ? "Hide" : "Why this result?"}</span>
          {open ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </div>
      </button>

      {open && (
        <div className="p-3.5 space-y-2 border-t border-amber-200/60 bg-white">
          <div className="flex items-start gap-2">
            <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-mono text-[10px] font-bold uppercase shrink-0">
              {concept}
            </span>
            <p className="text-slate-700 leading-relaxed text-xs">
              {explanation}
            </p>
          </div>

          {formula && (
            <div className="bg-slate-50 border border-slate-200 rounded p-2 text-slate-800 font-mono text-[11px]">
              <span className="text-slate-400 select-none mr-2">Formal Expression:</span>
              <span className="font-bold text-blue-700">{formula}</span>
            </div>
          )}

          {vivaTip && (
            <div className="flex items-start gap-2 text-slate-600 bg-emerald-50/50 border border-emerald-200/60 rounded p-2 text-[11px]">
              <Lightbulb className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
              <span><strong>Viva Examiner Answer:</strong> {vivaTip}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
