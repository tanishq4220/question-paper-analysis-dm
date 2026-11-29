"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import FormulaCard from "@/components/FormulaCard";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  Hash, 
  Calculator, 
  Layers, 
  Check, 
  ArrowRight, 
  RotateCcw,
  Sparkles,
  BookOpen
} from "lucide-react";

export default function ModularArithmeticPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // GCD state
  const [gcdA, setGcdA] = useState(252);
  const [gcdB, setGcdB] = useState(198);
  const [gcdResult, setGcdResult] = useState<any>(null);

  // Modular Inverse state
  const [invA, setInvA] = useState(7);
  const [invM, setInvM] = useState(26);
  const [invResult, setInvResult] = useState<any>(null);

  // Euler Phi state
  const [phiN, setPhiN] = useState(75);
  const [phiResult, setPhiResult] = useState<any>(null);

  // CRT state
  const [crtRems, setCrtRems] = useState("2, 3, 2");
  const [crtMods, setCrtMods] = useState("3, 5, 7");
  const [crtResult, setCrtResult] = useState<any>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await api.getModularArithmetic();
      setData(res);
      setGcdResult({
        euclid: res.euclid_gcd_demo,
        extended: res.bezout_identity_demo
      });
      setInvResult(res.modular_inverse_demo);
      setPhiResult(res.euler_phi_demo);
      setCrtResult(res.chinese_remainder_theorem_demo);
    } catch (e) {
      console.error("Failed to load Unit 4 data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleComputeGCD = async () => {
    try {
      const res = await api.calcGCD({ a: Number(gcdA), b: Number(gcdB) });
      setGcdResult(res);
    } catch (e: any) {
      alert("GCD error: " + e.message);
    }
  };

  const handleComputeInverse = async () => {
    try {
      const res = await api.calcModInverse({ a: Number(invA), m: Number(invM) });
      setInvResult(res);
    } catch (e: any) {
      alert("Inverse error: " + e.message);
    }
  };

  const handleComputePhi = async () => {
    try {
      const res = await api.calcEulerPhi({ n: Number(phiN) });
      setPhiResult(res);
    } catch (e: any) {
      alert("Euler Phi error: " + e.message);
    }
  };

  const handleComputeCRT = async () => {
    try {
      const rems = crtRems.split(",").map((s) => Number(s.trim()));
      const mods = crtMods.split(",").map((s) => Number(s.trim()));
      const res = await api.calcCRT({ remainders: rems, moduli: mods });
      setCrtResult(res);
    } catch (e: any) {
      alert("CRT error: " + e.message);
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen text-slate-800">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />
        <main className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-emerald-600 uppercase tracking-wider mb-1">
                <span>Unit 4 — Modular Arithmetic</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Divisibility, Euclid, FLT, CRT</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Modular Arithmetic & Number Theory Engine
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Formal analysis of division algorithm, Euclid&apos;s GCD steps, Bézout&apos;s identity, Fermat&apos;s Little Theorem, and Chinese Remainder Theorem.
              </p>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricCard
              title="Unit 4 Questions"
              value={data ? `${data.question_count} Qs` : "..."}
              subtitle="Extracted across 5 examination papers"
              icon={BookOpen}
              variant="emerald"
            />
            <MetricCard
              title="Unit 4 Weightage"
              value={data ? `${data.total_marks} Marks` : "..."}
              subtitle="Total marks allocated to Unit 4"
              icon={Layers}
              variant="emerald"
            />
            <MetricCard
              title="Euclid Algorithm"
              value={gcdResult?.euclid ? `gcd = ${gcdResult.euclid.gcd}` : "Active"}
              subtitle="Step-by-step division trace"
              icon={Calculator}
              variant="slate"
            />
            <MetricCard
              title="CRT System"
              value={crtResult?.solvable ? `x ≡ ${crtResult.solution} (mod ${crtResult.M})` : "Active"}
              subtitle="Pairwise coprime moduli"
              icon={Hash}
              variant="slate"
            />
          </div>

          {/* Interactive Tool 1: Euclid GCD & Extended Euclid */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-emerald-600" />
                  Euclid&apos;s Algorithm & Bézout&apos;s Identity (Extended Euclid)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Computes greatest common divisor gcd(a, b) and finds integer coefficients x, y such that a·x + b·y = gcd(a, b).
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <span>a =</span>
                  <input
                    type="number"
                    value={gcdA}
                    onChange={(e) => setGcdA(Number(e.target.value))}
                    className="w-20 px-2 py-1 border border-slate-300 rounded font-mono text-center text-xs"
                  />
                </div>
                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <span>b =</span>
                  <input
                    type="number"
                    value={gcdB}
                    onChange={(e) => setGcdB(Number(e.target.value))}
                    className="w-20 px-2 py-1 border border-slate-300 rounded font-mono text-center text-xs"
                  />
                </div>
                <button
                  onClick={handleComputeGCD}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-medium transition-colors"
                >
                  Calculate GCD
                </button>
              </div>
            </div>

            {gcdResult?.euclid && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Euclidean Division Steps
                  </div>
                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {gcdResult.euclid.steps.map((st: any) => (
                      <div key={st.step} className="p-2.5 rounded bg-slate-50 border border-slate-200 font-mono text-xs flex justify-between items-center">
                        <span className="text-slate-500 font-sans">Step {st.step}:</span>
                        <span className="font-semibold text-slate-800">{st.equation}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 p-3 bg-emerald-50 border border-emerald-200 rounded text-xs text-emerald-800 font-semibold flex justify-between items-center">
                    <span>Result: gcd({gcdResult.euclid.a}, {gcdResult.euclid.b}) =</span>
                    <span className="text-sm font-bold font-mono">{gcdResult.euclid.gcd}</span>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Bézout&apos;s Coefficients (Extended Euclid)
                  </div>
                  {gcdResult.extended && (
                    <div className="p-4 bg-slate-900 text-slate-100 rounded-lg space-y-3 font-mono text-xs">
                      <div>
                        <span className="text-slate-400">Equation:</span>{" "}
                        <span className="text-emerald-400 font-bold">{gcdResult.extended.bezout_identity}</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-slate-300">
                        <div>Coefficient x = <span className="text-white font-bold">{gcdResult.extended.x}</span></div>
                        <div>Coefficient y = <span className="text-white font-bold">{gcdResult.extended.y}</span></div>
                      </div>
                      <div className="text-[11px] text-slate-400 font-sans pt-2 border-t border-slate-800">
                        Bézout&apos;s Theorem guarantees that for integers a and b, there exist integers x and y such that ax + by = gcd(a, b).
                      </div>
                    </div>
                  )}

                  <div className="mt-4">
                    <WhyThisResult
                      question="Why is Extended Euclid crucial for Modular Inverses?"
                      concept="Bézout's Identity & Linear Diophantine Equations"
                      formula="ax + by = gcd(a, b)"
                      explanation={`By finding integer coefficients x and y such that ${gcdA}x + ${gcdB}y = gcd(${gcdA}, ${gcdB}), we obtain a solution to linear congruences. When gcd(a, m) = 1, this directly computes the modular inverse a⁻¹ mod m.`}
                      vivaTip="State that Bezout's identity guarantees integers x and y exist such that ax + by = gcd(a, b). When modulo m is applied, the term by vanishes, leaving ax ≡ 1 (mod m)."
                    />
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Interactive Tool 2: Modular Inverse & Euler Phi */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Modular Inverse */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Hash className="w-4 h-4 text-emerald-600" />
                Modular Multiplicative Inverse (a⁻¹ mod m)
              </h3>
              <p className="text-xs text-slate-500">
                Finds integer x such that a·x ≡ 1 (mod m). Exists iff gcd(a, m) = 1.
              </p>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="number"
                  value={invA}
                  onChange={(e) => setInvA(Number(e.target.value))}
                  className="w-20 px-2 py-1 border border-slate-300 rounded font-mono text-center text-xs"
                  placeholder="a"
                />
                <span className="text-xs text-slate-500">mod</span>
                <input
                  type="number"
                  value={invM}
                  onChange={(e) => setInvM(Number(e.target.value))}
                  className="w-20 px-2 py-1 border border-slate-300 rounded font-mono text-center text-xs"
                  placeholder="m"
                />
                <button
                  onClick={handleComputeInverse}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-medium"
                >
                  Compute Inverse
                </button>
              </div>

              {invResult && (
                <div className={`p-3 rounded text-xs ${invResult.exists ? "bg-emerald-50 border border-emerald-200 text-emerald-900" : "bg-rose-50 border border-rose-200 text-rose-900"}`}>
                  {invResult.exists ? (
                    <div className="space-y-1">
                      <div>Inverse: <strong className="font-mono">{invResult.a}⁻¹ ≡ {invResult.inverse} (mod {invResult.m})</strong></div>
                      <div className="text-[11px] text-emerald-700">Verification: {invResult.verification}</div>
                    </div>
                  ) : (
                    <div>No inverse: {invResult.reason}</div>
                  )}
                </div>
              )}
            </section>

            {/* Euler Totient */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                Euler&apos;s Totient Function φ(n)
              </h3>
              <p className="text-xs text-slate-500">
                Counts positive integers up to n that are relatively prime (coprime) to n.
              </p>

              <div className="flex items-center gap-2 pt-2">
                <span className="text-xs text-slate-600 font-mono">n =</span>
                <input
                  type="number"
                  value={phiN}
                  onChange={(e) => setPhiN(Number(e.target.value))}
                  className="w-24 px-2 py-1 border border-slate-300 rounded font-mono text-center text-xs"
                />
                <button
                  onClick={handleComputePhi}
                  className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-medium"
                >
                  Calculate φ(n)
                </button>
              </div>

              {phiResult && (
                <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
                  <div>Formula: <span className="font-mono text-slate-800">{phiResult.formula}</span></div>
                  <div>Result: <strong className="text-emerald-700 font-mono text-sm">φ({phiResult.n}) = {phiResult.phi}</strong></div>
                  <div className="text-[11px] text-slate-500">
                    Prime factors: {phiResult.prime_factors?.join(", ")}
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Interactive Tool 3: Chinese Remainder Theorem */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Hash className="w-5 h-5 text-emerald-600" />
                Chinese Remainder Theorem (CRT) System Solver
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Solves system of linear congruences: x ≡ aᵢ (mod mᵢ) for pairwise coprime moduli m₁, m₂, ..., mₖ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Remainders (aᵢ):</span>
                <input
                  type="text"
                  value={crtRems}
                  onChange={(e) => setCrtRems(e.target.value)}
                  className="w-36 px-2 py-1 border border-slate-300 rounded font-mono text-xs text-center"
                  placeholder="2, 3, 2"
                />
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700">Moduli (mᵢ):</span>
                <input
                  type="text"
                  value={crtMods}
                  onChange={(e) => setCrtMods(e.target.value)}
                  className="w-36 px-2 py-1 border border-slate-300 rounded font-mono text-xs text-center"
                  placeholder="3, 5, 7"
                />
              </div>
              <button
                onClick={handleComputeCRT}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded text-xs font-medium"
              >
                Solve System
              </button>
            </div>

            {crtResult && crtResult.solvable && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                    System Breakdown
                  </div>
                  {crtResult.steps.map((st: any, idx: number) => (
                    <div key={idx} className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono">
                      <div className="font-semibold text-emerald-700">{st.congruence}</div>
                      <div className="text-slate-600 text-[11px]">Mᵢ = {st.M_i}, Inverse yᵢ = {st.inverse_y_i}</div>
                      <div className="text-slate-500 text-[11px]">{st.term}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 space-y-2">
                    <div className="text-xs uppercase font-bold tracking-wider text-emerald-800">Unique Solution Modulo M = {crtResult.M}</div>
                    <div className="text-xl font-bold font-mono text-emerald-700">{crtResult.general_solution}</div>
                    <div className="text-xs text-emerald-800">
                      The smallest non-negative integer solution is <strong>x = {crtResult.solution}</strong>.
                    </div>
                  </div>

                  <div className="border border-slate-200 rounded p-3 text-xs space-y-1">
                    <div className="font-semibold text-slate-700">Verification:</div>
                    {crtResult.verification?.map((v: any, i: number) => (
                      <div key={i} className="text-slate-600 font-mono text-[11px]">
                        {v.congruence} = {v.result} (expected {v.expected}) {v.result === v.expected ? "✓" : "✗"}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Unit 4 Question Explorer */}
          {data?.questions && (
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-emerald-600" />
                Unit 4 Examination Questions
              </h2>
              <div className="space-y-3">
                {data.questions.map((q: any) => (
                  <div key={q.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">{q.question_number}</span>
                        <span className="text-xs font-semibold text-slate-700">{q.primary_topic}</span>
                        <span className="text-[10px] text-slate-400 font-mono">({q.difficulty})</span>
                      </div>
                      <p className="text-xs text-slate-800">{q.question_text}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <span className="text-xs font-bold text-slate-700">{q.marks} Marks</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
