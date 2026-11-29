"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import VennDiagram from "@/components/VennDiagram";
import FormulaCard from "@/components/FormulaCard";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  Sigma, 
  Layers, 
  Binary, 
  ArrowRight, 
  Info, 
  CheckCircle2, 
  Sparkles,
  HelpCircle,
  Copy
} from "lucide-react";
import Link from "next/link";

export default function DMAnalysisPage() {
  const [topicA, setTopicA] = useState("Sets");
  const [topicB, setTopicB] = useState("Propositional Logic");
  const [setData, setSetData] = useState<any>(null);
  const [topicsList, setTopicsList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"pie" | "operations" | "powerset">("pie");

  const loadSetAnalysis = async () => {
    try {
      setLoading(true);
      const [res, topRes] = await Promise.all([
        api.getSets(topicA, topicB),
        api.getTopics()
      ]);
      setSetData(res);
      setTopicsList(topRes);
    } catch (e) {
      console.error("Error loading set analysis:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSetAnalysis();
  }, [topicA, topicB]);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Discrete Mathematics: Set Theory & Logic Engine" 
          subtitle="Unit 1 Foundations: Sets, Cardinality, Inclusion-Exclusion, and Power Sets."
          onRefresh={loadSetAnalysis}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Universal Set Definition Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                  <Sigma className="w-4 h-4 text-blue-600" />
                  <span>Universal Question Set &amp; Partitions</span>
                </h2>
                <p className="text-[11px] text-slate-500">
                  Course syllabus partitioned into mutually exclusive and comprehensive subsets
                </p>
              </div>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                Q = U₁ ∪ U₂ ∪ U₃
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                <span className="text-slate-400 text-[10px] uppercase font-bold block">Universal Set Q</span>
                <span className="font-bold text-slate-900 text-sm">|Q| = 125 Questions</span>
              </div>
              <div className="bg-blue-50/60 p-2.5 rounded-lg border border-blue-200">
                <span className="text-blue-500 text-[10px] uppercase font-bold block">Partition U₁</span>
                <span className="font-bold text-blue-900 text-sm">|U₁| = 45 (Sets &amp; Logic)</span>
              </div>
              <div className="bg-emerald-50/60 p-2.5 rounded-lg border border-emerald-200">
                <span className="text-emerald-500 text-[10px] uppercase font-bold block">Partition U₂</span>
                <span className="font-bold text-emerald-900 text-sm">|U₂| = 50 (Relations/Fn)</span>
              </div>
              <div className="bg-pink-50/60 p-2.5 rounded-lg border border-pink-200">
                <span className="text-pink-500 text-[10px] uppercase font-bold block">Partition U₃</span>
                <span className="font-bold text-pink-900 text-sm">|U₃| = 30 (Counting)</span>
              </div>
            </div>
          </div>

          {/* Interactive Set Selector Controls */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-slate-100 mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                  Select Two Topic Sets to Compare
                </h3>
                <p className="text-[11px] text-slate-500">
                  Computes A ∪ B, A ∩ B, A − B, and the Principle of Inclusion and Exclusion
                </p>
              </div>

              {/* View Tabs */}
              <div className="flex items-center bg-slate-100 p-1 rounded-lg text-xs font-semibold">
                <button
                  onClick={() => setActiveTab("pie")}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                    activeTab === "pie" ? "bg-white text-blue-700 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Inclusion-Exclusion
                </button>
                <button
                  onClick={() => setActiveTab("operations")}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                    activeTab === "operations" ? "bg-white text-blue-700 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Set Operations (∩, ∪, −)
                </button>
                <button
                  onClick={() => setActiveTab("powerset")}
                  className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                    activeTab === "powerset" ? "bg-white text-blue-700 shadow-2xs font-bold" : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Power Set P(S)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-blue-700 uppercase tracking-wider mb-1">
                  Topic Set A (S_a)
                </label>
                <select
                  value={topicA}
                  onChange={(e) => setTopicA(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-300 rounded-md bg-white font-medium focus:outline-blue-500"
                >
                  {topicsList.map((t) => (
                    <option key={t.topic} value={t.topic}>
                      {t.topic} (|S| = {t.count})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-purple-700 uppercase tracking-wider mb-1">
                  Topic Set B (S_b)
                </label>
                <select
                  value={topicB}
                  onChange={(e) => setTopicB(e.target.value)}
                  className="w-full p-2 text-xs border border-slate-300 rounded-md bg-white font-medium focus:outline-purple-500"
                >
                  {topicsList.map((t) => (
                    <option key={t.topic} value={t.topic}>
                      {t.topic} (|S| = {t.count})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* TAB 1: INCLUSION-EXCLUSION */}
          {activeTab === "pie" && (
            <div className="space-y-6">
              {/* Venn Diagram Visualizer */}
              <VennDiagram
                setAName={topicA}
                setBName={topicB}
                cardA={setData?.cardinality_A ?? 20}
                cardB={setData?.cardinality_B ?? 10}
                cardIntersection={setData?.intersection?.cardinality ?? 0}
              />

              {/* Mathematical Derivation Card (Transparency requirement) */}
              <FormulaCard
                concept="Principle of Inclusion and Exclusion (Two Finite Sets)"
                symbol="|A ∪ B|"
                formula="|A ∪ B| = |A| + |B| − |A ∩ B|"
                input={
                  <div>
                    <div>Set A ({topicA}): |A| = {setData?.cardinality_A ?? 20}</div>
                    <div>Set B ({topicB}): |B| = {setData?.cardinality_B ?? 10}</div>
                    <div>Common Intersection: |A ∩ B| = {setData?.intersection?.cardinality ?? 0}</div>
                  </div>
                }
                calculation={
                  <div>
                    <div>1. Add individual cardinalities: {setData?.cardinality_A} + {setData?.cardinality_B} = {setData?.cardinality_A + setData?.cardinality_B}</div>
                    <div>2. Subtract double-counted intersection: ({setData?.cardinality_A + setData?.cardinality_B}) − {setData?.intersection?.cardinality}</div>
                    <div className="font-bold text-blue-700 mt-1">Result = {setData?.union?.cardinality}</div>
                  </div>
                }
                result={setData?.union?.cardinality ?? 30}
                interpretation={`Exactly ${setData?.union?.cardinality} unique questions test ${topicA} or ${topicB}. Overlapping cross-topic questions (${setData?.intersection?.cardinality}) are counted exactly once.`}
              />

              {/* Actual Intersection Questions (Requirement: Do not merely display a final number!) */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                      <Binary className="w-4 h-4 text-indigo-600" />
                      <span>Actual Questions in Intersection (A ∩ B)</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">
                      Explicit question elements where x ∈ A ∧ x ∈ B
                    </p>
                  </div>
                  <span className="font-mono text-xs font-bold bg-indigo-50 text-indigo-800 px-2 py-0.5 rounded border border-indigo-200">
                    Cardinality: {setData?.intersection?.cardinality ?? 0}
                  </span>
                </div>

                {setData?.intersection_elements?.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500 bg-slate-50 rounded-lg">
                    These two topic sets are disjoint (A ∩ B = ∅). No questions simultaneously cover both {topicA} and {topicB}.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {setData?.intersection_elements?.map((elem: any) => (
                      <div key={elem.id} className="p-3 rounded-lg bg-indigo-50/50 border border-indigo-200 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-mono font-bold px-1.5 py-0.5 rounded bg-indigo-200 text-indigo-900 text-[10px]">
                            {elem.number}
                          </span>
                          <span className="text-slate-800 font-medium">
                            &quot;{elem.text}&quot;
                          </span>
                        </div>
                        <Link
                          href={`/questions/${elem.id}`}
                          className="text-blue-600 font-bold hover:underline shrink-0 text-[11px]"
                        >
                          View Question →
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: SET OPERATIONS */}
          {activeTab === "operations" && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* A - B */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase text-slate-700 font-mono">
                      Difference A − B
                    </span>
                    <span className="text-xs font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">
                      |A − B| = {setData?.difference_A_minus_B?.cardinality}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Questions in {topicA} that do not touch {topicB}.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-[11px] max-h-36 overflow-y-auto">
                    &#123; {setData?.difference_A_minus_B?.elements?.slice(0, 10).join(", ")}
                    {setData?.difference_A_minus_B?.elements?.length > 10 ? ", ..." : ""} &#125;
                  </div>
                </div>

                {/* B - A */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase text-slate-700 font-mono">
                      Difference B − A
                    </span>
                    <span className="text-xs font-mono font-bold bg-purple-50 text-purple-700 px-2 py-0.5 rounded">
                      |B − A| = {setData?.difference_B_minus_A?.cardinality}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mb-3">
                    Questions in {topicB} that do not touch {topicA}.
                  </p>
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-[11px] max-h-36 overflow-y-auto">
                    &#123; {setData?.difference_B_minus_A?.elements?.slice(0, 10).join(", ")}
                    {setData?.difference_B_minus_A?.elements?.length > 10 ? ", ..." : ""} &#125;
                  </div>
                </div>
              </div>

              {/* Symmetric Difference */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase text-slate-700 font-mono">
                    Symmetric Difference A △ B = (A − B) ∪ (B − A)
                  </span>
                  <span className="text-xs font-mono font-bold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded">
                    |A △ B| = {setData?.symmetric_difference?.cardinality}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">
                  Questions testing either {topicA} or {topicB}, but strictly not both.
                </p>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 font-mono text-[11px]">
                  Formula: A △ B = &#123; x | (x ∈ A ∧ x ∉ B) ∨ (x ∈ B ∧ x ∉ A) &#125;
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: POWER SETS */}
          {activeTab === "powerset" && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                    Power Set P(S) Explorer
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    The set of all subsets of set S: |P(S)| = 2^|S|
                  </p>
                </div>
                <span className="font-mono text-xs font-bold bg-blue-50 text-blue-800 px-2.5 py-1 rounded">
                  2^{setData?.cardinality_A ?? 4} Subsets
                </span>
              </div>

              <div className="bg-blue-50/50 border border-blue-200 rounded-lg p-3 text-xs">
                <span className="font-bold text-blue-900 block mb-1">Theoretical Identity:</span>
                <p className="text-blue-800">
                  For a topic set of {setData?.cardinality_A} questions, the power set contains 2^{setData?.cardinality_A} = {Math.pow(2, Math.min(setData?.cardinality_A || 4, 16)).toLocaleString()} possible question combinations.
                </p>
              </div>

              <div>
                <span className="text-xs font-bold text-slate-700 block mb-2">
                  Sample Subsets from P({topicA}) (First 4 elements):
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                  {setData?.power_set_sample_A?.subsets_sample?.map((sub: any, idx: number) => (
                    <div key={idx} className="p-2 bg-slate-50 rounded border border-slate-200 truncate">
                      {sub.length === 0 ? "∅ (Empty set)" : `[ ${sub.join(", ")} ]`}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Viva Defence Note */}
          <WhyThisResult
            concept="Principle of Inclusion and Exclusion (PIE)"
            question="Why can't we simply add |A| + |B| to find the total questions?"
            explanation="If some examination questions simultaneously test two topics (e.g. both 'Sets' and 'Propositional Logic'), simple addition (|A| + |B|) counts these questions twice. The Subtraction Rule subtracts the cardinality of the intersection |A ∩ B| so each unique question is counted exactly once."
            formula="|A ∪ B| = |A| + |B| − |A ∩ B|"
            vivaTip="Quote Example 19 from Unit 1 lecture notes: |A ∪ B| = |A| + |B| − |A ∩ B| demonstrates that if A and B are not disjoint, the intersection must be subtracted."
          />
        </main>
      </div>
    </div>
  );
}
