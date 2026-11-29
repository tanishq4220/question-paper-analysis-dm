"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import FormulaCard from "@/components/FormulaCard";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  Share2, 
  Layers, 
  Check, 
  ArrowRight, 
  Route, 
  Palette,
  BookOpen,
  Sparkles
} from "lucide-react";

export default function GraphTheoryPage() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Dijkstra state
  const [startNode, setStartNode] = useState("A");
  const [dijkstraResult, setDijkstraResult] = useState<any>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await api.getGraphTheory();
      setData(res);
      setDijkstraResult(res.dijkstra_demo);
    } catch (e) {
      console.error("Failed to load Unit 5 data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRunDijkstra = async () => {
    try {
      const res = await api.runDijkstra({ start_node: startNode });
      setDijkstraResult(res);
    } catch (e: any) {
      alert("Dijkstra error: " + e.message);
    }
  };

  const graph = data?.graph_analysis;

  return (
    <div className="flex bg-slate-50 min-h-screen text-slate-800">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar />
        <main className="p-8 space-y-8 max-w-7xl mx-auto w-full">
          {/* Header */}
          <div className="border-b border-slate-200 pb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono font-semibold text-indigo-600 uppercase tracking-wider mb-1">
                <span>Unit 5 — Graph Theory</span>
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                <span>Handshaking, Dijkstra, Planar, Colouring</span>
              </div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
                Graph Theory & Network Analytics Engine
              </h1>
              <p className="text-sm text-slate-500 mt-1">
                Verification of Handshaking Lemma, Adjacency Matrix representations, Dijkstra shortest paths, Eulerian properties, and Graph Colouring.
              </p>
            </div>
          </div>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <MetricCard
              title="Vertices |V|"
              value={graph ? `${graph.vertex_count}` : "6"}
              subtitle="Vertices in network G = (V, E)"
              icon={Share2}
              variant="blue"
            />
            <MetricCard
              title="Edges |E|"
              value={graph ? `${graph.edge_count}` : "9"}
              subtitle="Edges connecting nodes"
              icon={Layers}
              variant="blue"
            />
            <MetricCard
              title="Handshaking Lemma"
              value={graph?.handshaking_lemma?.verified ? "Verified ✓" : "Pending"}
              subtitle={`Σ deg(v) = 2|E| = ${graph?.handshaking_lemma?.two_times_edges || 18}`}
              icon={Check}
              variant="emerald"
            />
            <MetricCard
              title="Chromatic Number χ(G)"
              value={graph ? `χ ≈ ${graph.coloring.chromatic_number_estimate}` : "3"}
              subtitle="Greedy vertex colouring"
              icon={Palette}
              variant="purple"
            />
          </div>

          {/* Section 1: Adjacency Matrix & Handshaking Lemma */}
          {graph && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Adjacency Matrix */}
              <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-indigo-600" />
                  Graph Adjacency Matrix A(G)
                </h2>
                <p className="text-xs text-slate-500">
                  Zero-one weighted matrix where A[i][j] represents edge weight between vertex vᵢ and vⱼ.
                </p>

                <div className="overflow-x-auto border border-slate-200 rounded-lg p-2 bg-slate-50">
                  <table className="w-full text-center font-mono text-xs">
                    <thead>
                      <tr>
                        <th className="p-2 text-slate-400"></th>
                        {graph.vertices.map((v: string) => (
                          <th key={v} className="p-2 font-bold text-indigo-700 bg-indigo-50/50 rounded">{v}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {graph.vertices.map((u: string, i: number) => (
                        <tr key={u}>
                          <td className="p-2 font-bold text-indigo-700 bg-indigo-50/50 rounded">{u}</td>
                          {graph.adjacency_matrix[i].map((val: number, j: number) => (
                            <td key={j} className={`p-2 border border-slate-200 ${val > 0 ? "bg-indigo-100 font-bold text-indigo-900" : "text-slate-400"}`}>
                              {val}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-3 gap-2 text-xs font-mono text-slate-600 pt-2">
                  {Object.entries(graph.degrees).map(([v, d]: any) => (
                    <div key={v} className="p-2 bg-slate-100 rounded flex justify-between">
                      <span>deg({v})</span>
                      <span className="font-bold text-slate-900">{d}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* Handshaking Lemma & Planarity */}
              <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <Check className="w-4 h-4 text-indigo-600" />
                  Handshaking Lemma & Planarity
                </h2>
                <p className="text-xs text-slate-500">
                  Theorem: In every graph, the sum of all vertex degrees equals twice the number of edges.
                </p>

                <div className="p-4 bg-indigo-50/80 border border-indigo-200 rounded-lg space-y-2 text-indigo-950">
                  <div className="text-xs uppercase font-bold tracking-wider text-indigo-800">Handshaking Lemma</div>
                  <div className="text-sm font-mono font-bold">
                    Σ deg(v) = {graph.handshaking_lemma.sum_degrees} = 2 · {graph.edge_count} = {graph.handshaking_lemma.two_times_edges}
                  </div>
                  <div className="text-xs text-indigo-800">
                    {graph.handshaking_lemma.handshaking_corollary}
                  </div>
                </div>

                <div className="p-4 bg-slate-900 text-slate-100 rounded-lg space-y-2 font-mono text-xs">
                  <div className="text-slate-400 font-sans text-xs font-semibold">Euler&apos;s Planar Formula</div>
                  <div className="text-emerald-400 font-bold text-sm">V - E + F = 2</div>
                  <div className="text-slate-300">
                    For |V| = {graph.planarity.V}, |E| = {graph.planarity.E} → Faces F = {graph.planarity.euler_faces}
                  </div>
                  <div className="text-slate-400 text-[11px] font-sans">
                    Edge bound: E ≤ 3V - 6 = {graph.planarity.planar_edge_bound_3V_minus_6}. (Satisfied: {graph.planarity.satisfies_bound ? "Yes" : "No"})
                  </div>
                </div>

                <div>
                  <WhyThisResult
                    question="Why does the sum of all vertex degrees always equal 2|E|?"
                    concept="Handshaking Lemma & Degree Invariant"
                    formula="Σ deg(v) = 2|E|"
                    explanation={`In an undirected graph, every single edge connects two vertices and contributes exactly 1 to the degree of both endpoints. Summing all degrees therefore counts every edge twice: ${graph.handshaking_lemma.sum_degrees} = 2 · ${graph.edge_count}.`}
                    vivaTip="Conclude with the famous corollary: In any graph, the number of vertices that have an odd degree must always be an even integer."
                  />
                </div>
              </section>
            </div>
          )}

          {/* Section 2: Dijkstra Algorithm Stepper */}
          <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                  <Route className="w-5 h-5 text-indigo-600" />
                  Dijkstra&apos;s Single Source Shortest Path Algorithm
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Greedy exploration finding minimal path weights from source vertex to all other network nodes.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-semibold text-slate-600">Start Vertex:</span>
                <select
                  value={startNode}
                  onChange={(e) => setStartNode(e.target.value)}
                  className="px-3 py-1.5 border border-slate-300 rounded font-mono text-xs bg-white"
                >
                  {graph?.vertices?.map((v: string) => (
                    <option key={v} value={v}>{v}</option>
                  )) || <option value="A">A</option>}
                </select>
                <button
                  onClick={handleRunDijkstra}
                  className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded text-xs font-medium"
                >
                  Run Dijkstra
                </button>
              </div>
            </div>

            {dijkstraResult && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Shortest Distance Vectors from Source ({dijkstraResult.start_node})
                  </div>
                  <div className="space-y-2">
                    {Object.entries(dijkstraResult.paths || {}).map(([dest, info]: any) => (
                      <div key={dest} className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex justify-between items-center text-xs">
                        <div>
                          <span className="font-mono font-bold text-indigo-700">{dest}</span>
                          <span className="text-slate-400 font-mono text-[11px] ml-2">Path: {info.path?.join(" → ")}</span>
                        </div>
                        <div className="font-mono font-bold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                          dist = {info.distance}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
                    Step-by-Step Priority Queue Relaxation
                  </div>
                  <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                    {dijkstraResult.steps?.map((st: any) => (
                      <div key={st.step} className="p-2.5 bg-slate-50 border border-slate-200 rounded text-xs font-mono">
                        <div className="flex justify-between items-center text-slate-700">
                          <span className="font-bold text-indigo-700">Step {st.step}: Selected Node {st.selected_node}</span>
                          <span className="text-slate-500 text-[11px]">dist = {st.current_distance}</span>
                        </div>
                        {st.updated_neighbors?.length > 0 ? (
                          <div className="mt-1 space-y-0.5 text-[11px] text-slate-600">
                            {st.updated_neighbors.map((u: any, i: number) => (
                              <div key={i} className="text-emerald-700">
                                Relaxed {u.neighbor}: {u.old_dist} → {u.new_dist} (via {u.relaxed_via})
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-[11px] text-slate-400 mt-0.5">No relaxations</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* Section 3: Eulerian & Graph Colouring */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Share2 className="w-4 h-4 text-indigo-600" />
                Eulerian Properties
              </h3>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
                <div>Type: <strong className="text-indigo-800">{graph?.eulerian_property?.type}</strong></div>
                <div className="text-slate-600">Odd degree vertices count: {graph?.eulerian_property?.odd_count}</div>
                <div className="text-[11px] text-slate-500 pt-1">
                  Euler Circuit theorem: A connected graph has an Euler circuit if and only if every vertex has even degree.
                </div>
              </div>
            </section>

            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Palette className="w-4 h-4 text-indigo-600" />
                Graph Colouring & Bipartite Check
              </h3>
              <div className="p-3 bg-slate-50 border border-slate-200 rounded text-xs space-y-1">
                <div>Is Bipartite: <strong className="text-indigo-800">{graph?.bipartite?.is_bipartite ? "Yes (2-Colorable)" : "No"}</strong></div>
                <div className="text-slate-600 font-mono text-[11px]">
                  Partition V₁ = [{graph?.bipartite?.partition_V1?.join(", ")}], V₂ = [{graph?.bipartite?.partition_V2?.join(", ")}]
                </div>
                <div className="text-[11px] text-slate-500 pt-1">
                  {graph?.bipartite?.theorem}
                </div>
              </div>
            </section>
          </div>

          {/* Unit 5 Questions */}
          {data?.questions && (
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-indigo-600" />
                Unit 5 Examination Questions
              </h2>
              <div className="space-y-3">
                {data.questions.map((q: any) => (
                  <div key={q.id} className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded">{q.question_number}</span>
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
