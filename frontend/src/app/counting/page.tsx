"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import FormulaCard from "@/components/FormulaCard";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  Calculator, 
  Sparkles, 
  HelpCircle, 
  Layers, 
  ArrowRight, 
  Check, 
  RotateCcw,
  Sliders,
  FileCheck
} from "lucide-react";

export default function CountingPage() {
  const [countingData, setCountingData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Question Paper Simulator state
  const [u1Avail, setU1Avail] = useState(10);
  const [u1Choose, setU1Choose] = useState(3);
  const [u2Avail, setU2Avail] = useState(10);
  const [u2Choose, setU2Choose] = useState(3);
  const [u3Avail, setU3Avail] = useState(10);
  const [u3Choose, setU3Choose] = useState(2);
  const [simResult, setSimResult] = useState<any>(null);

  // Standalone Permutation / Combination Calculator state
  const [calcN, setCalcN] = useState(10);
  const [calcR, setCalcR] = useState(3);
  const [calcType, setCalcType] = useState<"comb" | "perm">("comb");
  const [withRepetition, setWithRepetition] = useState(false);
  const [calcResult, setCalcResult] = useState<any>(null);

  const loadInitialCounting = async () => {
    try {
      setLoading(true);
      const res = await api.getCounting();
      setCountingData(res);
      setSimResult(res.selection_simulator);
      setCalcResult(res.sample_combinations);
    } catch (e) {
      console.error("Failed to load counting analysis:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInitialCounting();
  }, []);

  const handleRunSimulator = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await api.runSelectionSimulator({
        unit1_available: u1Avail,
        unit1_choose: u1Choose,
        unit2_available: u2Avail,
        unit2_choose: u2Choose,
        unit3_available: u3Avail,
        unit3_choose: u3Choose
      });
      setSimResult(res);
    } catch (e) {
      alert("Failed to run simulator");
    }
  };

  const handleCalcSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (calcType === "comb") {
        const res = await api.calcCombinations({ n: calcN, r: calcR, repetition: withRepetition });
        setCalcResult(res);
      } else {
        const res = await api.calcPermutations({ n: calcN, r: calcR, repetition: withRepetition });
        setCalcResult(res);
      }
    } catch (e) {
      alert("Calculation failed");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Counting, Permutations &amp; Combinations Simulator" 
          subtitle="Unit 3: Basics of Counting, Sum Rule, Product Rule, and Question-Paper Selection Simulator."
          onRefresh={loadInitialCounting}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              title="Sum Rule Potential"
              value={countingData?.sum_rule?.result ?? 30}
              subtitle="Single Question Selection (OR)"
              icon={Calculator}
              mathSymbol="n₁ + n₂ + n₃"
              variant="blue"
            />
            <MetricCard
              title="Product Rule Combinations"
              value={(countingData?.product_rule?.result ?? 1000).toLocaleString()}
              subtitle="Ordered Tuple Selections (AND)"
              icon={Layers}
              mathSymbol="n₁ × n₂ × n₃"
              variant="purple"
            />
            <MetricCard
              title="Exam Paper Blueprints"
              value={(simResult?.total_unique_papers ?? 14400).toLocaleString()}
              subtitle="C(n₁,x) × C(n₂,y) × C(n₃,z)"
              icon={FileCheck}
              mathSymbol="Π C(nᵢ, rᵢ)"
              variant="emerald"
            />
          </div>

          {/* Section 20: QUESTION-PAPER SELECTION SIMULATOR */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded uppercase tracking-wider">
                  Unit 3 Capstone Feature
                </span>
                <h2 className="text-lg font-black text-slate-900 mt-1">
                  Question-Paper Selection Simulator: &quot;How many possible papers can be generated?&quot;
                </h2>
                <p className="text-xs text-slate-500">
                  Calculates total possible examination papers using Combinations C(n, r) and the Product Rule.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500 block">Total Unique Exam Papers:</span>
                <span className="text-2xl font-black font-mono text-emerald-600">
                  {simResult?.total_unique_papers?.toLocaleString() ?? "91,125"}
                </span>
              </div>
            </div>

            {/* Inputs Form */}
            <form onSubmit={handleRunSimulator} className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              {/* Unit 1 */}
              <div className="p-3.5 bg-blue-50/60 border border-blue-200 rounded-xl space-y-2">
                <span className="font-bold text-blue-900 block text-xs">Unit 1: Set Theory &amp; Logic</span>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Available (n₁)</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={u1Avail}
                      onChange={(e) => setU1Avail(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Choose (x)</label>
                    <input
                      type="number"
                      min={1}
                      max={u1Avail}
                      value={u1Choose}
                      onChange={(e) => setU1Choose(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                </div>
                <div className="text-[11px] font-mono text-blue-700 pt-1">
                  Ways: C({u1Avail}, {u1Choose})
                </div>
              </div>

              {/* Unit 2 */}
              <div className="p-3.5 bg-emerald-50/60 border border-emerald-200 rounded-xl space-y-2">
                <span className="font-bold text-emerald-900 block text-xs">Unit 2: Relations &amp; Functions</span>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Available (n₂)</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={u2Avail}
                      onChange={(e) => setU2Avail(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Choose (y)</label>
                    <input
                      type="number"
                      min={1}
                      max={u2Avail}
                      value={u2Choose}
                      onChange={(e) => setU2Choose(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                </div>
                <div className="text-[11px] font-mono text-emerald-700 pt-1">
                  Ways: C({u2Avail}, {u2Choose})
                </div>
              </div>

              {/* Unit 3 */}
              <div className="p-3.5 bg-pink-50/60 border border-pink-200 rounded-xl space-y-2">
                <span className="font-bold text-pink-900 block text-xs">Unit 3: Counting</span>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Available (n₃)</label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={u3Avail}
                      onChange={(e) => setU3Avail(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-500 uppercase font-semibold block">Choose (z)</label>
                    <input
                      type="number"
                      min={1}
                      max={u3Avail}
                      value={u3Choose}
                      onChange={(e) => setU3Choose(parseInt(e.target.value) || 1)}
                      className="w-20 p-1.5 border border-slate-300 rounded font-mono bg-white"
                    />
                  </div>
                </div>
                <div className="text-[11px] font-mono text-pink-700 pt-1">
                  Ways: C({u3Avail}, {u3Choose})
                </div>
              </div>

              <div className="sm:col-span-3 flex justify-end">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                >
                  <Calculator className="w-4 h-4 text-emerald-400" />
                  <span>Calculate Paper Configurations</span>
                </button>
              </div>
            </form>

            {/* Derivation breakdown */}
            {simResult && (
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs font-mono space-y-2">
                <span className="font-bold text-slate-800 uppercase tracking-wider block text-[10px]">
                  Step-by-Step Mathematical Derivation:
                </span>
                <div className="space-y-1 text-slate-700">
                  {simResult.calculation_steps?.map((step: string, i: number) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-slate-200 text-slate-800 font-bold flex items-center justify-between">
                  <span>Product Rule Formula Result:</span>
                  <span className="text-emerald-700 text-sm font-black">{simResult.calculation_str}</span>
                </div>
              </div>
            )}
          </div>

          {/* Section 17 & 18: SUM RULE VS PRODUCT RULE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Sum Rule Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    The Sum Rule (OR Principle)
                  </h3>
                  <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                    |A ∪ B| = |A| + |B|
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Choose one question from Unit 1 OR Unit 2. If Unit 1 provides 4 choices and Unit 2 provides 3 choices, then:
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-center text-sm font-bold text-blue-900 mb-3">
                  4 + 3 = 7 possible ways
                </div>
              </div>

              <div className="bg-blue-50/50 p-2.5 rounded border border-blue-200/60 text-[11px] text-blue-900">
                <strong>Disjoint Condition:</strong> Tasks cannot be performed simultaneously.
              </div>
            </div>

            {/* Product Rule Card */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    The Product Rule (AND Principle)
                  </h3>
                  <span className="font-mono text-xs font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                    |A × B| = |A| × |B|
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  Select one question from Unit 1 AND one question from Unit 2 sequentially. If Unit 1 has 4 choices and Unit 2 has 3 choices, then:
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-center text-sm font-bold text-purple-900 mb-3">
                  4 × 3 = 12 possible ways
                </div>
              </div>

              <div className="bg-purple-50/50 p-2.5 rounded border border-purple-200/60 text-[11px] text-purple-900">
                <strong>Sequential Stages:</strong> Task 2 occurs for every branch of Task 1.
              </div>
            </div>
          </div>

          {/* Section 19: PERMUTATIONS / COMBINATIONS INTERACTIVE CALCULATOR */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Interactive Permutations &amp; Combinations Calculator
                </h3>
                <p className="text-[11px] text-slate-500">
                  Step-by-step evaluation of P(n, r) and C(n, r) with factorial simplification
                </p>
              </div>

              {/* Perm vs Comb Toggle */}
              <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-bold">
                <button
                  onClick={() => setCalcType("comb")}
                  className={`px-3 py-1 rounded cursor-pointer ${
                    calcType === "comb" ? "bg-white text-blue-700 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  C(n, r) Combination
                </button>
                <button
                  onClick={() => setCalcType("perm")}
                  className={`px-3 py-1 rounded cursor-pointer ${
                    calcType === "perm" ? "bg-white text-blue-700 shadow-2xs" : "text-slate-600"
                  }`}
                >
                  P(n, r) Permutation
                </button>
              </div>
            </div>

            <form onSubmit={handleCalcSubmit} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs items-end">
              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                  Total Items (n)
                </label>
                <input
                  type="number"
                  min={0}
                  max={25}
                  value={calcN}
                  onChange={(e) => setCalcN(parseInt(e.target.value) || 0)}
                  className="w-full p-2 border border-slate-300 rounded font-mono"
                  required
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                  Selected / Arranged (r)
                </label>
                <input
                  type="number"
                  min={0}
                  max={calcN}
                  value={calcR}
                  onChange={(e) => setCalcR(parseInt(e.target.value) || 0)}
                  className="w-full p-2 border border-slate-300 rounded font-mono"
                  required
                />
              </div>

              <div className="flex items-center gap-2 pb-2">
                <input
                  type="checkbox"
                  id="repetitionCheck"
                  checked={withRepetition}
                  onChange={(e) => setWithRepetition(e.target.checked)}
                  className="w-4 h-4 text-blue-600 rounded"
                />
                <label htmlFor="repetitionCheck" className="text-xs text-slate-700 font-medium select-none">
                  With Repetition
                </label>
              </div>

              <div>
                <button
                  type="submit"
                  className="w-full p-2 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-bold transition-colors cursor-pointer"
                >
                  Evaluate Formula
                </button>
              </div>
            </form>

            {calcResult && (
              <div className="mt-3">
                <FormulaCard
                  concept={calcResult.concept}
                  symbol={calcType === "comb" ? `C(${calcN}, ${calcR})` : `P(${calcN}, ${calcR})`}
                  formula={calcResult.formula}
                  input={`n = ${calcN}, r = ${calcR} (Repetition: ${withRepetition ? "Allowed" : "No"})`}
                  calculation={
                    <div>
                      {calcResult.calculation_steps?.map((st: string, idx: number) => (
                        <div key={idx}>{st}</div>
                      ))}
                    </div>
                  }
                  result={calcResult.result}
                  interpretation={calcResult.explanation}
                />
              </div>
            )}
          </div>

          {/* Viva Help Section */}
          <WhyThisResult
            concept="Permutation vs. Combination Distinction"
            question="When should an examiner use Permutations P(n,r) versus Combinations C(n,r)?"
            explanation="Combinations C(n, r) = n! / (r!(n-r)!) apply whenever the order of selection does not matter (e.g. choosing 5 questions for an exam paper). Permutations P(n, r) = n! / (n-r)! apply when the sequence/ordering of elements is significant (e.g. arranging questions into Section 1 and Section 2 order)."
            formula="P(n, r) = C(n, r) × P(r, r) = C(n, r) × r!"
            vivaTip="Quote Theorem 1 from Combinations lecture notes: Any r-permutation is formed by selecting an r-combination and ordering it in r! ways."
          />
        </main>
      </div>
    </div>
  );
}
