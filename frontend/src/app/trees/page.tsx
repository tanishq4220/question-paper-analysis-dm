"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import FormulaCard from "@/components/FormulaCard";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  GitFork, 
  Layers, 
  Check, 
  ArrowRight, 
  Binary, 
  Network,
  BookOpen,
  Sparkles,
  Zap
} from "lucide-react";

export default function TreesPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // BST state
  const [bstInput, setBstInput] = useState("50, 30, 70, 20, 40, 60, 80");
  const [bstResult, setBstResult] = useState<any>(null);

  // Huffman state
  const [huffmanResult, setHuffmanResult] = useState<any>(null);

  // MST state
  const [mstResult, setMstResult] = useState<any>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await api.getTrees();
      setData(res);
      setBstResult(res.bst_demo);
      setHuffmanResult(res.huffman_demo);
      setMstResult({
        kruskal: res.kruskal_demo,
        prim: res.prim_demo
      });
    } catch (e) {
      console.error("Failed to load Unit 6 data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRunBST = async () => {
    try {
      const vals = bstInput.split(",").map((s) => Number(s.trim())).filter((n) => !isNaN(n));
      const res = await api.runBST({ values: vals });
      setBstResult(res);
    } catch (e: any) {
      alert("BST error: " + e.message);
    }
  };

  const flow = data?.max_flow_min_cut_demo;

  return (
    <div className="flex bg-slate-50 min-h-screen text-slate-800">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />
        <main className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-purple-600 uppercase tracking-wider mb-1">
                <span>Unit 6 — Trees & Transport Networks</span>
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                <span>BST, Huffman, Kruskal, Prim, Max Flow Min Cut</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Trees, Spanning Trees & Flow Networks Engine
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Formal analysis of tree properties (|E| = |V| - 1), BST traversals, Huffman prefix coding, Minimum Spanning Trees (MST), and Max-Flow Min-Cut Theorem.
              </p>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricCard
              title="Tree Property"
              value="|E| = |V| - 1"
              subtitle="Acyclic & uniquely connected"
              icon={GitFork}
              variant="purple"
            />
            <MetricCard
              title="Kruskal MST Weight"
              value={mstResult?.kruskal ? `${mstResult.kruskal.total_weight}` : "14"}
              subtitle="Minimal total edge cost"
              icon={Layers}
              variant="emerald"
            />
            <MetricCard
              title="Huffman Avg Code"
              value={huffmanResult ? `${huffmanResult.average_bits_per_symbol} bits` : "2.28 bits"}
              subtitle="Optimal prefix-free code"
              icon={Binary}
              variant="blue"
            />
            <MetricCard
              title="Max Flow = Min Cut"
              value={flow ? `${flow.max_flow} Units` : "15 Units"}
              subtitle="Ford-Fulkerson theorem"
              icon={Zap}
              variant="amber"
            />
          </div>

          {/* Section 1: Binary Search Tree (BST) & Traversals */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Binary className="w-5 h-5 text-purple-600" />
                  Binary Search Tree (BST) & Tree Traversals
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  In-order traversal of a BST always yields keys in strictly ascending sorted order.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-600">Keys:</span>
                <input
                  type="text"
                  value={bstInput}
                  onChange={(e) => setBstInput(e.target.value)}
                  className="w-56 px-2.5 py-1.5 border border-slate-300 rounded font-mono text-xs"
                />
                <button
                  onClick={handleRunBST}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded text-xs font-medium"
                >
                  Build BST
                </button>
              </div>
            </div>

            {bstResult && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 bg-purple-50/70 border border-purple-200 rounded-lg space-y-1">
                  <div className="text-xs font-bold text-purple-900 uppercase tracking-wider">In-order Traversal (L-Root-R)</div>
                  <div className="text-sm font-mono font-bold text-purple-700">
                    [{bstResult.inorder_traversal?.join(", ")}]
                  </div>
                  <div className="text-[11px] text-purple-800">
                    Sorted property verified: {bstResult.inorder_sorted_property ? "Yes ✓" : "No"}
                  </div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">Pre-order Traversal (Root-L-R)</div>
                  <div className="text-sm font-mono font-bold text-slate-800">
                    [{bstResult.preorder_traversal?.join(", ")}]
                  </div>
                  <div className="text-[11px] text-slate-500">Root visited first</div>
                </div>

                <div className="p-4 bg-slate-50 border border-slate-200 rounded-lg space-y-1">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">Post-order Traversal (L-R-Root)</div>
                  <div className="text-sm font-mono font-bold text-slate-800">
                    [{bstResult.postorder_traversal?.join(", ")}]
                  </div>
                  <div className="text-[11px] text-slate-500">Root visited last</div>
                </div>
              </div>
            )}
          </section>

          {/* Section 2: Minimum Spanning Tree (MST) Kruskal & Prim */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <GitFork className="w-5 h-5 text-purple-600" />
                Minimum Spanning Tree (MST) Algorithms
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                Kruskal&apos;s Algorithm (edge sorting with Union-Find disjoint sets) and Prim&apos;s Algorithm (cut-edge expansion).
              </p>
            </div>

            {mstResult?.kruskal && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Kruskal&apos;s Union-Find Step Trace
                  </div>
                  <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                    {mstResult.kruskal.steps?.map((st: any) => (
                      <div
                        key={st.step}
                        className={`p-2.5 rounded border text-xs font-mono flex justify-between items-center ${
                          st.status === "ACCEPTED"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-900"
                            : "bg-slate-50 border-slate-200 text-slate-500 line-through opacity-75"
                        }`}
                      >
                        <div>
                          <span className="font-bold">Edge {st.edge}</span> (weight: {st.weight})
                          <div className="text-[10px] font-sans no-underline mt-0.5">{st.reason}</div>
                        </div>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded font-sans uppercase">
                          {st.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="p-4 bg-slate-900 text-slate-100 rounded-lg space-y-2 font-mono text-xs">
                    <div className="text-slate-400 font-sans text-xs font-semibold">MST Selected Edges & Weight</div>
                    <div className="text-emerald-400 font-bold text-base">
                      Total Weight = {mstResult.kruskal.total_weight}
                    </div>
                    <div className="space-y-1 text-slate-300">
                      {mstResult.kruskal.mst_edges?.map((e: any, i: number) => (
                        <div key={i}>
                          ({e.from}, {e.to}) — weight {e.weight}
                        </div>
                      ))}
                    </div>
                    <div className="text-slate-400 text-[11px] font-sans pt-2 border-t border-slate-800">
                      {mstResult.kruskal.theorem_verification}
                    </div>
                  </div>

                  <WhyThisResult
                    question="Why does Kruskal's algorithm guarantee a global minimum spanning tree?"
                    concept="Matroid Theory & The Cut Property"
                    formula="|E_mst| = |V| - 1"
                    explanation={`Kruskal's algorithm greedily chooses the smallest available edge that does not form a cycle. Because cycle matroids possess the greedy choice property, this local greedy choice is guaranteed to construct the optimal global minimum spanning tree of weight ${mstResult.kruskal.total_weight}.`}
                    vivaTip="Explain that the Disjoint Set (Union-Find) algorithm performs cycle detection in nearly linear O(E alpha(V)) time."
                  />
                </div>
              </div>
            )}
          </section>

          {/* Section 3: Huffman Coding & Max-Flow Min-Cut */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Huffman Coding */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Binary className="w-4 h-4 text-purple-600" />
                Prefix Codes & Huffman Coding
              </h3>
              <p className="text-xs text-slate-500">
                Optimal variable-length prefix-free codes minimizing weighted path length.
              </p>

              {huffmanResult && (
                <div className="space-y-3">
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.entries(huffmanResult.codes || {}).map(([ch, code]: any) => (
                      <div key={ch} className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono flex justify-between">
                        <span className="font-bold text-slate-700">{ch}</span>
                        <span className="text-purple-700 font-bold">{code}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-purple-50 border border-purple-200 rounded text-xs text-purple-900 flex justify-between items-center">
                    <span>Average Bits per Symbol:</span>
                    <strong className="font-mono text-sm">{huffmanResult.average_bits_per_symbol} bits</strong>
                  </div>

                  <div className="text-[11px] text-slate-500">
                    {huffmanResult.prefix_free_property}
                  </div>
                </div>
              )}
            </section>

            {/* Max Flow Min Cut */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-4 h-4 text-purple-600" />
                Max-Flow Min-Cut Theorem
              </h3>
              <p className="text-xs text-slate-500">
                The maximum value of an (s, t)-flow equals the minimum capacity of an (s, t)-cut.
              </p>

              {flow && (
                <div className="space-y-3">
                  <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-emerald-900 space-y-1">
                    <div className="text-xs uppercase font-bold tracking-wider text-emerald-800">Theorem Verification</div>
                    <div className="text-lg font-mono font-bold text-emerald-700">
                      Max Flow ({flow.max_flow}) = Min Cut Capacity ({flow.min_cut_capacity})
                    </div>
                    <div className="text-xs text-emerald-800">
                      Satisfied: {flow.theorem_verified ? "True ✓" : "False"}
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1 font-mono">
                    <div className="font-semibold text-slate-700 font-sans">Min Cut Partition:</div>
                    <div className="text-slate-600">Source Side S = [{flow.min_cut_partition?.source_side_S?.join(", ")}]</div>
                    <div className="text-slate-600">Sink Side T = [{flow.min_cut_partition?.sink_side_T?.join(", ")}]</div>
                  </div>
                </div>
              )}
            </section>
          </div>

          {/* Unit 6 Questions */}
          {data?.questions && (
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-600" />
                Unit 6 Examination Questions
              </h2>
              <div className="space-y-3">
                {data.questions.map((q: any) => (
                  <div key={q.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">{q.question_number}</span>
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
