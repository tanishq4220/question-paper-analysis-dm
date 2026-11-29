"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import MetricCard from "@/components/MetricCard";
import FormulaCard from "@/components/FormulaCard";
import { api } from "@/lib/api";
import { 
  Network, 
  Table as TableIcon, 
  GitBranch, 
  HelpCircle, 
  Layers, 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Filter, 
  Check, 
  X,
  ArrowRight,
  Info,
  Maximize2
} from "lucide-react";
import Link from "next/link";

export default function RelationsPage() {
  const [relData, setRelData] = useState<any>(null);
  const [matrixData, setMatrixData] = useState<any>(null);
  const [fnData, setFnData] = useState<any>(null);
  const [phpData, setPhpData] = useState<any>(null);
  const [warshallData, setWarshallData] = useState<any>(null);
  const [warshallStep, setWarshallStep] = useState<number>(0);

  const [loading, setLoading] = useState(true);
  const [selectedUnit, setSelectedUnit] = useState<number | undefined>(undefined);
  const [searchQuestion, setSearchQuestion] = useState("");
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);
  const [cellSize, setCellSize] = useState<"sm" | "md" | "lg">("md");

  const [activeTab, setActiveTab] = useState<"matrix" | "functions" | "pigeonhole" | "warshall">("matrix");

  const loadAll = async () => {
    try {
      setLoading(true);
      const [rRes, mRes, fRes, pRes, wRes] = await Promise.all([
        api.getRelations(),
        api.getRelationMatrix(selectedUnit, 30),
        api.getFunctions(),
        api.getPigeonhole(),
        api.getWarshallDemo()
      ]);

      setRelData(rRes);
      setMatrixData(mRes);
      setFnData(fRes);
      setPhpData(pRes);
      setWarshallData(wRes);
    } catch (e) {
      console.error("Relations data fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, [selectedUnit]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Relations, Matrices &amp; Functions Engine" 
          subtitle="Unit 2: Binary Relations R ⊆ Q × T, Zero-One Matrices, Warshall Closure, Functions, and Dirichlet Box Principle."
          onRefresh={loadAll}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard
              title="Relation Pairs |R|"
              value={relData?.cardinality_R ?? 150}
              subtitle="Valid Question-Topic Tuples"
              icon={Network}
              mathSymbol="R ⊆ Q × T"
              variant="blue"
            />
            <MetricCard
              title="Cartesian Size |Q × T|"
              value={relData?.total_cartesian_product_size ?? 2750}
              subtitle="Theoretical Maximum Pairs"
              icon={Layers}
              mathSymbol="|Q| × |T|"
              variant="slate"
            />
            <MetricCard
              title="Matrix Density"
              value={`${relData?.relation_density_pct ?? 5.5}%`}
              subtitle="Active 1-entries in M_R"
              icon={TableIcon}
              mathSymbol="ρ(MR)"
              variant="emerald"
            />
            <MetricCard
              title="Domain Coverage"
              value={`${relData?.domain_size ?? 125} / 125`}
              subtitle="Questions with ≥1 Topic"
              icon={GitBranch}
              mathSymbol="Dom(R)"
              variant="purple"
            />
          </div>

          {/* Navigation Sub-Tabs */}
          <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-2 shadow-xs">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setActiveTab("matrix")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "matrix" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Zero-One Matrix MR
              </button>
              <button
                onClick={() => setActiveTab("functions")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "functions" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Function Mapping (f : Q → T)
              </button>
              <button
                onClick={() => setActiveTab("pigeonhole")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "pigeonhole" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Pigeonhole Principle ⌈n / m⌉
              </button>
              <button
                onClick={() => setActiveTab("warshall")}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "warshall" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Warshall Transitive Closure
              </button>
            </div>

            <div className="text-xs font-mono text-slate-500 hidden md:block">
              Discrete Mathematics Unit 2
            </div>
          </div>

          {/* TAB 1: ZERO-ONE RELATION MATRIX */}
          {activeTab === "matrix" && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-100">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <TableIcon className="w-4 h-4 text-blue-600" />
                      <span>Interactive Zero-One Relation Matrix MR</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Rows = Questions (Qi), Columns = Discrete Topics (Tj). Entry MR[i,j] = 1 iff (Qi, Tj) ∈ R.
                    </p>
                  </div>

                  {/* Filter & Zoom Bar */}
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <select
                      value={selectedUnit || ""}
                      onChange={(e) => setSelectedUnit(e.target.value ? parseInt(e.target.value) : undefined)}
                      className="p-1.5 border border-slate-300 rounded-md bg-white text-xs font-medium"
                    >
                      <option value="">All Units (Full Matrix)</option>
                      <option value="1">Unit 1 Matrix</option>
                      <option value="2">Unit 2 Matrix</option>
                      <option value="3">Unit 3 Matrix</option>
                    </select>

                    <div className="flex items-center border border-slate-300 rounded-md overflow-hidden bg-slate-50">
                      <button
                        onClick={() => setCellSize("sm")}
                        className={`px-2 py-1 text-[11px] font-mono ${cellSize === "sm" ? "bg-blue-600 text-white" : "text-slate-600"}`}
                      >
                        S
                      </button>
                      <button
                        onClick={() => setCellSize("md")}
                        className={`px-2 py-1 text-[11px] font-mono ${cellSize === "md" ? "bg-blue-600 text-white" : "text-slate-600"}`}
                      >
                        M
                      </button>
                      <button
                        onClick={() => setCellSize("lg")}
                        className={`px-2 py-1 text-[11px] font-mono ${cellSize === "lg" ? "bg-blue-600 text-white" : "text-slate-600"}`}
                      >
                        L
                      </button>
                    </div>
                  </div>
                </div>

                {/* Matrix Table */}
                <div className="overflow-x-auto border border-slate-200 rounded-lg max-h-[500px] overflow-y-auto relative">
                  <table className="w-full text-xs text-center border-collapse">
                    <thead className="bg-slate-100 sticky top-0 z-20 shadow-2xs">
                      <tr>
                        <th className="p-2 border-r border-b border-slate-200 text-left font-mono font-bold text-slate-700 bg-slate-100 sticky left-0 z-30 min-w-[100px]">
                          Q \ Topic
                        </th>
                        {matrixData?.cols_topics?.map((t: any, cIdx: number) => (
                          <th
                            key={t.id}
                            onMouseEnter={() => setHoveredCol(cIdx)}
                            onMouseLeave={() => setHoveredCol(null)}
                            className={`p-2 border-b border-slate-200 font-mono text-[10px] whitespace-nowrap min-w-[70px] transition-colors ${
                              hoveredCol === cIdx ? "bg-blue-100 text-blue-900 font-bold" : "text-slate-700"
                            }`}
                            title={t.name}
                          >
                            <span className="truncate max-w-[80px] inline-block">{t.name}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {matrixData?.rows_questions?.map((q: any, rIdx: number) => {
                        const isRowHover = hoveredRow === rIdx;
                        return (
                          <tr
                            key={q.id}
                            onMouseEnter={() => setHoveredRow(rIdx)}
                            onMouseLeave={() => setHoveredRow(null)}
                            className={`transition-colors ${isRowHover ? "bg-blue-50/70" : "hover:bg-slate-50"}`}
                          >
                            <td className={`p-2 border-r border-b border-slate-200 text-left font-mono font-bold sticky left-0 z-10 text-[11px] transition-colors ${
                              isRowHover ? "bg-blue-100 text-blue-950" : "bg-white text-slate-800"
                            }`}>
                              <span title={q.text}>{q.number}</span>
                            </td>

                            {matrixData?.cols_topics?.map((t: any, cIdx: number) => {
                              const val = matrixData.matrix[rIdx]?.[cIdx] ?? 0;
                              const isColHover = hoveredCol === cIdx;
                              const isHighlighted = isRowHover || isColHover;

                              return (
                                <td
                                  key={cIdx}
                                  className={`border-b border-r border-slate-100 font-mono transition-all ${
                                    cellSize === "sm" ? "p-1 text-[10px]" : cellSize === "md" ? "p-2 text-xs" : "p-3 text-sm"
                                  } ${
                                    val === 1
                                      ? "bg-blue-600 text-white font-black"
                                      : isHighlighted
                                      ? "bg-slate-100/60 text-slate-300"
                                      : "text-slate-200"
                                  }`}
                                  title={`${q.number} × ${t.name}: ${val}`}
                                >
                                  {val}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-2">
                  <span>Legend: 1 = Related ((Qi, Tj) ∈ R), 0 = Not Related</span>
                  <span>Dimensions: {matrixData?.dimensions}</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: FUNCTION MAPPING (f : Q -> T) */}
          {activeTab === "functions" && (
            <div className="space-y-6">
              <FormulaCard
                concept="Primary Topic Functional Mapping f : Q → T"
                symbol="f : Q → T"
                formula="f(q) = primary_topic(q) ∈ T for every question q ∈ Q"
                input={
                  <div>
                    <div>Domain |Q|: {fnData?.domain_size} questions</div>
                    <div>Codomain |T|: {fnData?.codomain_size} Discrete topics</div>
                    <div>Range |f(Q)|: {fnData?.range_size} active topics covered</div>
                  </div>
                }
                calculation={
                  <div>
                    <div>Injective condition: f(a) = f(b) ⇒ a = b</div>
                    <div>Surjective condition: Range == Codomain</div>
                    <div>Bijective condition: Injective ∧ Surjective</div>
                  </div>
                }
                result={fnData?.is_bijective ? "Bijective (Invertible)" : "Not Bijective"}
                interpretation="f is a well-defined function because every question has exactly one primary syllabus classification."
              />

              {/* Injective / Surjective Analysis Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                {/* Injective Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold uppercase tracking-wider text-slate-700">
                      Injective (One-to-One)
                    </span>
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                      fnData?.is_injective ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                    }`}>
                      {fnData?.is_injective ? "Holds True" : "Does Not Hold"}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    {fnData?.injective_analysis}
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2 text-slate-500 font-mono text-[11px]">
                    Collisions count: {fnData?.collision_count} topics assigned to multiple questions.
                  </div>
                </div>

                {/* Surjective Card */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold uppercase tracking-wider text-slate-700">
                      Surjective (Onto)
                    </span>
                    <span className={`px-2 py-0.5 rounded font-mono font-bold text-xs ${
                      fnData?.is_surjective ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                    }`}>
                      {fnData?.is_surjective ? "Holds True (Full Coverage)" : "Partial Coverage"}
                    </span>
                  </div>
                  <p className="text-slate-600 leading-relaxed mb-3">
                    {fnData?.surjective_analysis}
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded p-2 text-slate-500 font-mono text-[11px]">
                    Range size: {fnData?.range_size} / Codomain size: {fnData?.codomain_size}
                  </div>
                </div>
              </div>

              {/* Sample Mappings Visualization */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 font-mono">
                  Sample Function Mapping Pairs f(q) = t
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs font-mono">
                  {fnData?.sample_mappings?.slice(0, 15).map((m: any, idx: number) => (
                    <div key={idx} className="p-2 rounded bg-slate-50 border border-slate-200 flex items-center justify-between">
                      <span className="font-bold text-blue-700">{m.question_number}</span>
                      <span className="text-slate-400">→</span>
                      <span className="text-slate-800 truncate max-w-[130px]" title={m.topic}>
                        {m.topic}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PIGEONHOLE PRINCIPLE */}
          {activeTab === "pigeonhole" && (
            <div className="space-y-6">
              <FormulaCard
                concept="Dirichlet's Pigeonhole Principle (PHP)"
                symbol="⌈n / m⌉"
                formula="Guaranteed Lower Bound = ⌈n / m⌉"
                input={
                  <div>
                    <div>Pigeons (Questions n): {phpData?.pigeons_count_n}</div>
                    <div>Pigeonholes (Topics m): {phpData?.holes_count_m}</div>
                    <div>Average ratio: {phpData?.average_ratio} questions/topic</div>
                  </div>
                }
                calculation={
                  <div>
                    <div>Compute fraction: {phpData?.pigeons_count_n} / {phpData?.holes_count_m} = {phpData?.average_ratio}</div>
                    <div>Apply ceiling function: ⌈{phpData?.average_ratio}⌉ = {phpData?.guaranteed_minimum}</div>
                  </div>
                }
                result={`At least ${phpData?.guaranteed_minimum} questions`}
                interpretation={`Guaranteed that at least one topic contains ≥ ${phpData?.guaranteed_minimum} questions.`}
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Theoretical Minimum</span>
                  <span className="text-2xl font-black text-blue-600 block mt-1">
                    ≥ {phpData?.guaranteed_minimum}
                  </span>
                  <span className="text-[11px] text-slate-400">Guaranteed by ⌈n/m⌉</span>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Actual Observed Maximum</span>
                  <span className="text-2xl font-black text-emerald-600 block mt-1">
                    {phpData?.actual_max_count}
                  </span>
                  <span className="text-[11px] text-slate-400">Topic: {phpData?.actual_max_topic}</span>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Observed Margin</span>
                  <span className="text-2xl font-black text-purple-600 block mt-1">
                    +{phpData?.difference_from_bound}
                  </span>
                  <span className="text-[11px] text-slate-400">Exceeds theoretical floor</span>
                </div>
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-xs text-emerald-900 leading-relaxed font-sans">
                <div className="font-bold mb-1 flex items-center gap-1.5">
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>Mathematical Verification:</span>
                </div>
                {phpData?.verification}
              </div>
            </div>
          )}

          {/* TAB 4: WARSHALL'S ALGORITHM */}
          {activeTab === "warshall" && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Network className="w-4 h-4 text-blue-600" />
                    <span>Warshall&apos;s Algorithm (Transitive Closure Walkthrough)</span>
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Step-by-step matrix sequence W0, W1, ..., Wn computing path reachability
                  </p>
                </div>

                {/* Step Selector Buttons */}
                <div className="flex items-center gap-1.5 font-mono text-xs">
                  {warshallData?.history?.map((h: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => setWarshallStep(idx)}
                      className={`px-2.5 py-1 rounded border text-xs font-bold transition-all cursor-pointer ${
                        warshallStep === idx
                          ? "bg-blue-600 text-white border-blue-600 shadow-2xs"
                          : "bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      W{idx}
                    </button>
                  ))}
                </div>
              </div>

              {/* Current Warshall Step Display */}
              {warshallData?.history?.[warshallStep] && (
                <div className="space-y-3">
                  <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-lg text-xs">
                    <span className="font-bold text-blue-900 block font-mono">
                      {warshallData.history[warshallStep].title}
                    </span>
                    <p className="text-blue-800 mt-0.5">
                      {warshallData.history[warshallStep].notes}
                    </p>
                  </div>

                  {/* Render Matrix */}
                  <div className="inline-block border border-slate-200 rounded-lg overflow-hidden font-mono text-center text-xs">
                    <table className="border-collapse">
                      <tbody>
                        {warshallData.history[warshallStep].matrix.map((row: number[], r: number) => (
                          <tr key={r}>
                            <td className="p-2 border-r border-b border-slate-200 bg-slate-100 font-bold text-slate-600 w-8">
                              v{r + 1}
                            </td>
                            {row.map((val: number, c: number) => (
                              <td
                                key={c}
                                className={`w-10 h-10 border-r border-b border-slate-200 font-bold ${
                                  val === 1 ? "bg-blue-600 text-white" : "bg-white text-slate-300"
                                }`}
                              >
                                {val}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Expandable Viva Help Section */}
          <WhyThisResult
            concept="Relation vs. Function Formalism"
            question="Why is R ⊆ Q × T a relation, and how does it differ from function f?"
            explanation="A single question can test multiple topics simultaneously (e.g. Set Operations AND Venn Diagrams), so one question may map to multiple topics. Hence, the relation R ⊆ Q × T is multi-valued. In contrast, the primary function f: Q → T uniquely assigns each question to its single primary topic, satisfying the mathematical definition of a function (every element in domain maps to exactly one element in codomain)."
            formula="R ⊆ Q × T (Relation) vs. f: Q → T (Function)"
            vivaTip="Crucial viva distinction: Explain that relations allow one-to-many associations, whereas functions require single unique values for every input in the domain."
          />
        </main>
      </div>
    </div>
  );
}
