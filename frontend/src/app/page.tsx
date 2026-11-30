"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { 
  ArrowRight, 
  Sparkles, 
  Binary, 
  Sigma, 
  Network, 
  Calculator, 
  Repeat, 
  TrendingUp, 
  CheckCircle2, 
  BookOpen,
  Layers,
  ChevronRight,
  ShieldCheck,
  RefreshCw
} from "lucide-react";
import { api } from "@/lib/api";

export default function LandingPage() {
  const router = useRouter();
  const [loadingDemo, setLoadingDemo] = useState(false);

  const handleLaunchDemo = async () => {
    try {
      setLoadingDemo(true);
      await api.seedDemo();
      router.push("/dashboard");
    } catch (e) {
      router.push("/dashboard");
    } finally {
      setLoadingDemo(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-blue-100 selection:text-blue-900">
      {/* Top Academic Header Bar */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/20">
              <Binary className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sm tracking-wide text-slate-900 flex items-center gap-2">
                <span>QUESTION PAPER ANALYSIS SYSTEM</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-mono px-2 py-0.5 rounded-full font-semibold border border-blue-200">
                  DM COURSE PROJECT
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-mono">
                Discrete Mathematics Framework • Units 1 to 6 (Complete Syllabus)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleLaunchDemo}
              disabled={loadingDemo}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md border border-blue-200 transition-colors cursor-pointer"
            >
              {loadingDemo ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-blue-600" />}
              <span>{loadingDemo ? "Loading Demo..." : "Load Demo Dataset"}</span>
            </button>

            <Link
              href="/dashboard"
              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-md shadow-sm transition-all hover:shadow-blue-500/20"
            >
              <span>Open Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="py-16 md:py-24 px-6 border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">
          <div className="max-w-5xl mx-auto text-center relative z-10">
            {/* Academic badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium mb-6 font-mono">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span>Discrete Mathematical Rigor • No Black-Box AI Centrality</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-slate-950 uppercase leading-none">
              QUESTION PAPER <br />
              <span className="text-blue-700">ANALYSIS SYSTEM</span>
            </h1>

            <p className="mt-6 text-lg md:text-xl text-slate-800 font-semibold max-w-3xl mx-auto">
              Analyze historical question papers using Discrete Mathematical Concepts.
            </p>

            <p className="mt-3 text-sm md:text-base text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Transform previous-year question papers into structured sets, relations, functions, 
              counting models, and empirical historical patterns.
            </p>

            {/* CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/dashboard"
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg shadow-md shadow-blue-600/20 flex items-center gap-2 transition-all hover:-translate-y-0.5"
              >
                <span>Analyze Question Papers</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <button
                onClick={handleLaunchDemo}
                disabled={loadingDemo}
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 text-sm font-bold rounded-lg shadow-xs flex items-center gap-2 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>{loadingDemo ? "Preparing Demo Data..." : "Explore 5 Past Papers (150 Questions)"}</span>
              </button>
            </div>

            {/* Pipeline Visual */}
            <div className="mt-14 max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-4 font-mono">
                Formal Discrete Mathematics Processing Chain
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2 text-xs md:text-sm font-bold font-mono">
                <span className="px-3 py-1.5 rounded-lg bg-slate-100 text-slate-800 border border-slate-200">
                  Papers
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-blue-50 text-blue-800 border border-blue-200">
                  Extraction
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-800 border border-indigo-200">
                  Question Sets Q
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-violet-50 text-violet-800 border border-violet-200">
                  Relations R ⊆ Q × T
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Functions f: Q → T
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-amber-50 text-amber-800 border border-amber-200">
                  Counting C(n,r)
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200">
                  Modular & Graphs
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-purple-50 text-purple-800 border border-purple-200">
                  Trees & Flow
                </span>
                <span className="text-blue-600 font-black">→</span>
                <span className="px-3 py-1.5 rounded-lg bg-slate-900 text-white shadow-xs">
                  Visual Dashboard
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Six Concept Cards */}
        <section className="py-14 px-6 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Theoretical Foundation Across All 3 Units
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              Every feature of this system visibly maps to Discrete Mathematics principles.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. Sets */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  UNIT 1 • A ∪ B, A ∩ B
                </span>
                <Sigma className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">SETS</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Group and compare questions as well-defined mathematical sets. Compute unions, intersections, set differences, and power sets.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                A ∩ B = &#123; x | x ∈ A ∧ x ∈ B &#125;
              </div>
            </div>

            {/* 2. Relations */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  UNIT 2 • R ⊆ Q × T
                </span>
                <Network className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">RELATIONS</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Map questions to topics via binary relation R ⊆ Q × T. Inspect zero-one relation matrices M_R and run Warshall's algorithm for transitive closures.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                MR[i,j] = 1 iff (Qi, Tj) ∈ R
              </div>
            </div>

            {/* 3. Functions */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  UNIT 2 • f : Q → T
                </span>
                <Layers className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">FUNCTIONS</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Analyze primary topic mappings. Formally verify injectivity, surjectivity, bijectivity, and domain-codomain-range correspondences.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                f(x) = f(y) ⇒ x = y (Injective test)
              </div>
            </div>

            {/* 4. Cardinality */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-violet-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-violet-600 bg-violet-50 px-2 py-0.5 rounded border border-violet-200">
                  UNIT 1 • |S|, PIE
                </span>
                <Binary className="w-5 h-5 text-slate-400 group-hover:text-violet-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">CARDINALITY</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Measure topic sizes and compute the Principle of Inclusion and Exclusion (PIE) with step-by-step arithmetic and actual question elements.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                |A ∪ B| = |A| + |B| − |A ∩ B|
              </div>
            </div>

            {/* 5. Counting */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-amber-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  UNIT 3 • Sum & Product
                </span>
                <Calculator className="w-5 h-5 text-slate-400 group-hover:text-amber-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">COUNTING</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Calculate possible paper generation configurations via combinations C(n,r), permutations P(n,r), and the Sum and Product counting rules.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                C(n,r) = n! / (r!(n−r)!)
              </div>
            </div>

            {/* 6. Pattern Analysis */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-slate-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-slate-700 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                  LONGITUDINAL • 2022-2026
                </span>
                <Repeat className="w-5 h-5 text-slate-400 group-hover:text-slate-700 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">PATTERN ANALYSIS</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Study historical repetition and year-wise syllabus distribution. Evaluates exact recurrences and rewordings without fake AI claims.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                ⌈n / m⌉ (Pigeonhole guarantee)
              </div>
            </div>

            {/* 7. Modular Arithmetic */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-emerald-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  UNIT 4 • Euclid, FLT, CRT
                </span>
                <Calculator className="w-5 h-5 text-slate-400 group-hover:text-emerald-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">MODULAR ARITHMETIC</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Division algorithm, Extended Euclid Bézout coefficients, modular inverses, Euler&apos;s Totient φ(n), and Chinese Remainder Theorem systems.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                a^(p-1) ≡ 1 (mod p), ax + by = gcd(a,b)
              </div>
            </div>

            {/* 8. Graph Theory */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-indigo-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
                  UNIT 5 • Handshaking, Dijkstra
                </span>
                <Network className="w-5 h-5 text-slate-400 group-hover:text-indigo-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">GRAPH THEORY</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Adjacency matrices, Handshaking Lemma (Σ deg(v) = 2|E|), Dijkstra shortest paths, Planar Euler formula, and Graph Colouring.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                V - E + F = 2, Σ deg(v) = 2|E|
              </div>
            </div>

            {/* 9. Trees & Flow Networks */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 hover:border-purple-400 hover:shadow-sm transition-all group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-mono font-bold text-purple-600 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                  UNIT 6 • BST, Huffman, MST
                </span>
                <Binary className="w-5 h-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
              </div>
              <h3 className="text-base font-bold text-slate-900">TREES & FLOW NETWORKS</h3>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                Binary Search Tree traversals, Huffman prefix coding, Kruskal and Prim Minimum Spanning Trees, and Max-Flow Min-Cut Theorem.
              </p>
              <div className="mt-3 pt-3 border-t border-slate-100 font-mono text-[11px] text-slate-500">
                |E| = |V| - 1, Max Flow = Min Cut
              </div>
            </div>
          </div>
        </section>

        {/* Section: Where Discrete Mathematics is Applied */}
        <section className="py-14 px-6 bg-slate-100/60 border-t border-slate-200">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold font-mono text-blue-700 uppercase tracking-widest">
                Viva-Ready Architecture
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                Where Discrete Mathematics is Applied
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                How every exam question flows through course syllabus structures:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-sm mb-3">
                  1
                </div>
                <h4 className="font-bold text-sm text-slate-900">SET THEORY</h4>
                <div className="text-[11px] text-blue-600 font-mono font-semibold my-1">
                  Question Categorization
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Questions are grouped into sets Q, U₁, U₂, U₃, and topic sets S_topics. We compute intersections to find cross-topic problems.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold text-sm mb-3">
                  2
                </div>
                <h4 className="font-bold text-sm text-slate-900">RELATIONS</h4>
                <div className="text-[11px] text-indigo-600 font-mono font-semibold my-1">
                  Question-Topic Mapping
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Pairs (q, t) form relation R ⊆ Q × T represented via interactive zero-one matrices M_R and Warshall reachability closures.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-3">
                  3
                </div>
                <h4 className="font-bold text-sm text-slate-900">FUNCTIONS</h4>
                <div className="text-[11px] text-emerald-600 font-mono font-semibold my-1">
                  Primary Topic Mapping
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Function f: Q → T maps each question to its primary syllabus unit, testing injectivity, surjectivity, and Pigeonhole lower bounds ⌈n/m⌉.
                </p>
              </div>

              <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm mb-3">
                  4
                </div>
                <h4 className="font-bold text-sm text-slate-900">COUNTING</h4>
                <div className="text-[11px] text-amber-600 font-mono font-semibold my-1">
                  Exam Generation Simulator
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mt-2">
                  Calculates total possible question paper permutations C(n₁, x) × C(n₂, y) × C(n₃, z) under university blueprint constraints.
                </p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg transition-colors shadow-sm"
              >
                <span>Proceed to Analytics Dashboard</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 px-6 text-center text-xs text-slate-500">
        <p className="font-medium text-slate-700">
          Question Paper Analysis System Using Discrete Mathematical Concepts
        </p>
        <p className="text-[11px] text-slate-400 mt-1">
          Designed for Discrete Mathematics Course Project evaluation • Built with Next.js, FastAPI &amp; SQLite
        </p>
      </footer>
    </div>
  );
}
