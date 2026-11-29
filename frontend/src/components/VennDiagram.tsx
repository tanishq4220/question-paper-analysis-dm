"use client";

import { useState } from "react";

interface VennDiagramProps {
  setAName: string;
  setBName: string;
  cardA: number;
  cardB: number;
  cardIntersection: number;
  onRegionSelect?: (region: "onlyA" | "onlyB" | "intersection" | "all") => void;
}

export default function VennDiagram({
  setAName,
  setBName,
  cardA,
  cardB,
  cardIntersection,
  onRegionSelect
}: VennDiagramProps) {
  const [activeRegion, setActiveRegion] = useState<string>("all");

  const onlyA = Math.max(0, cardA - cardIntersection);
  const onlyB = Math.max(0, cardB - cardIntersection);
  const totalUnion = cardA + cardB - cardIntersection;

  const handleSelect = (region: "onlyA" | "onlyB" | "intersection" | "all") => {
    setActiveRegion(region);
    if (onRegionSelect) onRegionSelect(region);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Set Visualizer (Venn Formulation)
          </h3>
          <p className="text-[11px] text-slate-500">
            Click regions to inspect partitioned question sets
          </p>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono bg-blue-50 text-blue-800 px-2 py-1 rounded border border-blue-200">
          <span>|A ∪ B| = {totalUnion}</span>
        </div>
      </div>

      <div className="relative w-full max-w-[420px] h-[210px] mx-auto flex items-center justify-center my-2 select-none">
        {/* Circle A */}
        <div
          onClick={() => handleSelect("onlyA")}
          className={`absolute left-8 w-44 h-44 rounded-full border-2 transition-all cursor-pointer flex flex-col items-start justify-center pl-7 ${
            activeRegion === "onlyA"
              ? "bg-blue-500/20 border-blue-600 ring-2 ring-blue-400"
              : "bg-blue-500/10 border-blue-400 hover:bg-blue-500/15"
          }`}
          title={`Only ${setAName} (A − B): ${onlyA}`}
        >
          <span className="text-[11px] font-bold text-blue-900 truncate max-w-[70px]">
            {setAName}
          </span>
          <span className="text-xl font-extrabold text-blue-700">{onlyA}</span>
          <span className="text-[9px] text-blue-600 font-mono">A − B</span>
        </div>

        {/* Circle B */}
        <div
          onClick={() => handleSelect("onlyB")}
          className={`absolute right-8 w-44 h-44 rounded-full border-2 transition-all cursor-pointer flex flex-col items-end justify-center pr-7 ${
            activeRegion === "onlyB"
              ? "bg-purple-500/20 border-purple-600 ring-2 ring-purple-400"
              : "bg-purple-500/10 border-purple-400 hover:bg-purple-500/15"
          }`}
          title={`Only ${setBName} (B − A): ${onlyB}`}
        >
          <span className="text-[11px] font-bold text-purple-900 truncate max-w-[70px]">
            {setBName}
          </span>
          <span className="text-xl font-extrabold text-purple-700">{onlyB}</span>
          <span className="text-[9px] text-purple-600 font-mono">B − A</span>
        </div>

        {/* Intersection Area Center */}
        <div
          onClick={() => handleSelect("intersection")}
          className={`z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer ${
            activeRegion === "intersection"
              ? "bg-indigo-600/30 border-2 border-indigo-700 ring-2 ring-indigo-400 scale-105"
              : "bg-indigo-600/15 border border-indigo-300 hover:bg-indigo-600/25"
          }`}
          title={`Intersection (A ∩ B): ${cardIntersection}`}
        >
          <span className="text-[10px] font-mono font-bold text-indigo-950">A ∩ B</span>
          <span className="text-2xl font-black text-indigo-900">{cardIntersection}</span>
          <span className="text-[9px] text-indigo-700 font-medium">Common</span>
        </div>
      </div>

      {/* Region Legend Buttons */}
      <div className="grid grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-center text-xs">
        <button
          onClick={() => handleSelect("onlyA")}
          className={`p-1.5 rounded border transition-colors ${
            activeRegion === "onlyA" ? "bg-blue-100 border-blue-400 text-blue-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700"
          }`}
        >
          <div className="text-[10px] text-slate-500 uppercase">Only A</div>
          <div className="font-mono font-bold">{onlyA}</div>
        </button>
        <button
          onClick={() => handleSelect("intersection")}
          className={`p-1.5 rounded border transition-colors ${
            activeRegion === "intersection" ? "bg-indigo-100 border-indigo-400 text-indigo-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700"
          }`}
        >
          <div className="text-[10px] text-slate-500 uppercase">A ∩ B</div>
          <div className="font-mono font-bold">{cardIntersection}</div>
        </button>
        <button
          onClick={() => handleSelect("onlyB")}
          className={`p-1.5 rounded border transition-colors ${
            activeRegion === "onlyB" ? "bg-purple-100 border-purple-400 text-purple-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700"
          }`}
        >
          <div className="text-[10px] text-slate-500 uppercase">Only B</div>
          <div className="font-mono font-bold">{onlyB}</div>
        </button>
        <button
          onClick={() => handleSelect("all")}
          className={`p-1.5 rounded border transition-colors ${
            activeRegion === "all" ? "bg-slate-200 border-slate-400 text-slate-900 font-bold" : "bg-slate-50 border-slate-200 text-slate-700"
          }`}
        >
          <div className="text-[10px] text-slate-500 uppercase">Total Union</div>
          <div className="font-mono font-bold">{totalUnion}</div>
        </button>
      </div>
    </div>
  );
}
