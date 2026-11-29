"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import { 
  Settings as SettingsIcon, 
  RotateCcw, 
  Database, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Cpu,
  RefreshCw,
  Sliders
} from "lucide-react";

export default function SettingsPage() {
  const [summary, setSummary] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [seededMsg, setSeededMsg] = useState<string | null>(null);

  const [subjectTitle, setSubjectTitle] = useState("Discrete Mathematics");
  const [defaultMarks, setDefaultMarks] = useState(5);
  const [similarityThreshold, setSimilarityThreshold] = useState(70);

  const loadStats = async () => {
    try {
      const res = await api.getSummary();
      setSummary(res);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleReSeed = async () => {
    try {
      setLoading(true);
      await api.seedDemo();
      setSeededMsg("Database refreshed: 5 examination papers (2022-2026) and 125 questions seeded.");
      setTimeout(() => setSeededMsg(null), 4000);
      loadStats();
    } catch (e) {
      alert("Failed to re-seed database");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="System Settings &amp; Discrete Math Configuration" 
          subtitle="Database state, demo datasets, and analytical threshold parameters."
          onRefresh={loadStats}
        />

        <main className="p-6 space-y-6 max-w-4xl mx-auto w-full">
          {/* Database Control Card */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Database className="w-4 h-4 text-blue-600" />
                  <span>SQLite Database State</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Local relational database file: <code className="font-mono bg-slate-100 px-1 py-0.5 rounded">backend/dm_analyzer.db</code>
                </p>
              </div>

              <button
                onClick={handleReSeed}
                disabled={loading}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold transition-all shadow-xs cursor-pointer disabled:opacity-50"
              >
                {loading ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RotateCcw className="w-3.5 h-3.5" />}
                <span>{loading ? "Re-seeding..." : "Reset to Default Demo Dataset"}</span>
              </button>
            </div>

            {seededMsg && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>{seededMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Papers Table</span>
                <span className="text-sm font-bold text-slate-900">{summary?.papers_analyzed ?? 5} Records</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Questions Table</span>
                <span className="text-sm font-bold text-slate-900">{summary?.total_questions ?? 125} Records</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Topics Table</span>
                <span className="text-sm font-bold text-slate-900">{summary?.topics_identified ?? 22} Records</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Similar Questions</span>
                <span className="text-sm font-bold text-slate-900">{summary?.repeated_questions ?? 27} Pairs</span>
              </div>
            </div>
          </div>

          {/* Academic Curriculum Preferences */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-4">
            <div className="pb-3 border-b border-slate-100">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <Sliders className="w-4 h-4 text-purple-600" />
                <span>Curriculum &amp; Analytical Parameters</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Customize default parameters for report generation and similarity matching
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Course Subject
                </label>
                <input
                  type="text"
                  value={subjectTitle}
                  onChange={(e) => setSubjectTitle(e.target.value)}
                  className="w-full p-2 border border-slate-300 rounded bg-white"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Default Question Marks
                </label>
                <input
                  type="number"
                  value={defaultMarks}
                  onChange={(e) => setDefaultMarks(parseInt(e.target.value) || 5)}
                  className="w-full p-2 border border-slate-300 rounded bg-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                  Similarity Threshold (%)
                </label>
                <input
                  type="number"
                  min={50}
                  max={99}
                  value={similarityThreshold}
                  onChange={(e) => setSimilarityThreshold(parseInt(e.target.value) || 70)}
                  className="w-full p-2 border border-slate-300 rounded bg-white font-mono"
                />
              </div>
            </div>
          </div>

          {/* Implemented Syllabus Checklist */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 font-mono">
              Course Project Syllabus Verification Checklist (Units 1 to 6)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-blue-50/50 border border-blue-200 space-y-1">
                <span className="font-bold text-blue-900 block font-mono text-[11px]">Unit 1: Set Theory &amp; Logic</span>
                <div className="text-blue-800 space-y-0.5 text-[11px]">
                  <div>✓ Question Sets (Q, U1-U6)</div>
                  <div>✓ Set Operations (∪, ∩, −, △)</div>
                  <div>✓ Cardinality &amp; Comparisons</div>
                  <div>✓ Principle of Inclusion-Exclusion</div>
                  <div>✓ Power Sets P(S)</div>
                  <div>✓ Propositional Logic &amp; Induction</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-emerald-50/50 border border-emerald-200 space-y-1">
                <span className="font-bold text-emerald-900 block font-mono text-[11px]">Unit 2: Relations &amp; Functions</span>
                <div className="text-emerald-800 space-y-0.5 text-[11px]">
                  <div>✓ Binary Relations R ⊆ Q × T</div>
                  <div>✓ Zero-One Matrix MR</div>
                  <div>✓ Equivalence Relations &amp; Classes</div>
                  <div>✓ Warshall Transitive Closure</div>
                  <div>✓ Functions f: Q → T</div>
                  <div>✓ Injective/Surjective/Bijective</div>
                  <div>✓ Pigeonhole Principle ⌈n/m⌉</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-pink-50/50 border border-pink-200 space-y-1">
                <span className="font-bold text-pink-900 block font-mono text-[11px]">Unit 3: Counting</span>
                <div className="text-pink-800 space-y-0.5 text-[11px]">
                  <div>✓ Sum Rule (|A ∪ B| for A ∩ B = ∅)</div>
                  <div>✓ Product Rule (|A × B|)</div>
                  <div>✓ Permutations P(n, r)</div>
                  <div>✓ Combinations C(n, r)</div>
                  <div>✓ Symmetry C(n, r) = C(n, n-r)</div>
                  <div>✓ Exam Paper Simulator Π C(nᵢ, rᵢ)</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-amber-50/50 border border-amber-200 space-y-1">
                <span className="font-bold text-amber-900 block font-mono text-[11px]">Unit 4: Modular Arithmetic</span>
                <div className="text-amber-800 space-y-0.5 text-[11px]">
                  <div>✓ Division Algorithm (a = qd + r)</div>
                  <div>✓ Euclid&apos;s GCD Algorithm</div>
                  <div>✓ Extended Euclid Bézout Identity</div>
                  <div>✓ Modular Inverse (a⁻¹ mod m)</div>
                  <div>✓ Fermat&apos;s Little Theorem (FLT)</div>
                  <div>✓ Chinese Remainder Theorem (CRT)</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-indigo-50/50 border border-indigo-200 space-y-1">
                <span className="font-bold text-indigo-900 block font-mono text-[11px]">Unit 5: Graph Theory</span>
                <div className="text-indigo-800 space-y-0.5 text-[11px]">
                  <div>✓ Adjacency Matrix A(G)</div>
                  <div>✓ Handshaking Lemma (Σ deg(v) = 2|E|)</div>
                  <div>✓ Eulerian Circuit &amp; Path Tests</div>
                  <div>✓ Dijkstra Shortest Path Stepper</div>
                  <div>✓ Planar Graph Euler Formula</div>
                  <div>✓ Graph Colouring &amp; Bipartite</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-purple-50/50 border border-purple-200 space-y-1">
                <span className="font-bold text-purple-900 block font-mono text-[11px]">Unit 6: Trees</span>
                <div className="text-purple-800 space-y-0.5 text-[11px]">
                  <div>✓ Tree Characterization (|E| = |V|-1)</div>
                  <div>✓ Binary Search Tree (BST) &amp; Traversals</div>
                  <div>✓ Huffman Prefix Coding &amp; Entropy</div>
                  <div>✓ Kruskal&apos;s MST with Union-Find</div>
                  <div>✓ Prim&apos;s Greedy Cut Expansion</div>
                  <div>✓ Max-Flow Min-Cut Theorem</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
