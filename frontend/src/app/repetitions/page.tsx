"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  Repeat, 
  Sparkles, 
  HelpCircle, 
  Layers, 
  CheckCircle2, 
  Calendar, 
  ArrowUpRight,
  TrendingUp,
  Tag
} from "lucide-react";
import Link from "next/link";

export default function RepetitionsPage() {
  const [repData, setRepData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"exact" | "similar" | "topics">("exact");

  const loadRepetitions = async () => {
    try {
      setLoading(true);
      const res = await api.getRepetitions();
      setRepData(res);
    } catch (e) {
      console.error("Failed to load repetitions:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRepetitions();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Question Repetition &amp; Similarity Analysis" 
          subtitle="Longitudinal recurrence detection using normalized equivalence classes and TF-IDF cosine metrics."
          onRefresh={loadRepetitions}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Top Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <MetricCard
              title="Exact Repetitions"
              value={repData?.exact_repetitions_count ?? 8}
              subtitle="Verbatim Recurrent Questions"
              icon={Repeat}
              mathSymbol="R_exact"
              variant="blue"
            />
            <MetricCard
              title="Similar / Reworded"
              value={repData?.similar_questions_count ?? 15}
              subtitle="Cosine Similarity ≥ 70%"
              icon={Sparkles}
              mathSymbol="cos(θ)"
              variant="purple"
            />
            <MetricCard
              title="Recurring Core Topics"
              value={repData?.repeated_topics?.length ?? 22}
              subtitle="Persisting Across ≥2 Years"
              icon={Layers}
              mathSymbol="T_recur"
              variant="emerald"
            />
          </div>

          {/* Sub Navigation Tabs */}
          <div className="bg-white border border-slate-200 rounded-xl p-2 shadow-xs flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <button
                onClick={() => setActiveTab("exact")}
                className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "exact" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Exact Question Repetitions ({repData?.exact_repetitions_count ?? 0})
              </button>
              <button
                onClick={() => setActiveTab("similar")}
                className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "similar" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Similar &amp; Reworded Questions ({repData?.similar_questions_count ?? 0})
              </button>
              <button
                onClick={() => setActiveTab("topics")}
                className={`px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                  activeTab === "topics" ? "bg-blue-600 text-white shadow-2xs" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                Repeated Core Topics
              </button>
            </div>

            <span className="text-[11px] font-mono text-slate-400 hidden sm:block">
              Archive: 2022 - 2026
            </span>
          </div>

          {/* TAB 1: EXACT REPETITIONS */}
          {activeTab === "exact" && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Repeat className="w-4 h-4 text-blue-600" />
                    <span>Exact Verbatim Question Recurrences</span>
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Grouped by string normalization equivalence relation: [q] = &#123; q&apos; ∈ Q | norm(q) = norm(q&apos;) &#125;
                  </p>
                </div>

                <div className="space-y-3">
                  {repData?.exact_repetitions?.map((rec: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-300 transition-all shadow-2xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-200/70">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-blue-600 text-white text-[10px] font-mono font-bold">
                            Repeated {rec.occurrences} Times
                          </span>
                          <span className="text-xs font-bold text-slate-800">
                            {rec.primary_topic}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            (Unit {rec.units.join(", ")})
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-slate-700">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span>Appeared in Years: {rec.years.join(", ")}</span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-900 font-medium leading-relaxed">
                        &quot;{rec.representative_text}&quot;
                      </p>

                      <div className="mt-3 pt-2 flex items-center justify-between text-[11px] text-slate-500 font-mono">
                        <span>IDs: {rec.question_ids.join(" • ")}</span>
                        <span className="text-blue-600 font-semibold">100% Text Match</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SIMILAR & REWORDED (TF-IDF SUPPORTING) */}
          {activeTab === "similar" && (
            <div className="space-y-4">
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
                <div className="pb-3 border-b border-slate-100">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span>Similar &amp; Reworded Questions (TF-IDF Cosine Similarity)</span>
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    Supporting analytical measure comparing vocabulary vectors across different examination sessions
                  </p>
                </div>

                <div className="space-y-3">
                  {repData?.similar_questions?.map((pair: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-purple-50/30 border border-purple-200 hover:border-purple-300 transition-all text-xs"
                    >
                      <div className="flex items-center justify-between mb-3 pb-2 border-b border-purple-200/60 font-mono text-[11px]">
                        <span className="font-bold text-purple-900">
                          Pair Comparison • Unit {pair.unit} ({pair.primary_topic})
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-900 font-bold">
                            {pair.similarity_type}
                          </span>
                          <span className="text-purple-800 font-black text-sm">
                            {pair.similarity_score}%
                          </span>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <div className="bg-white p-3 rounded-lg border border-purple-150">
                          <span className="text-[10px] font-mono text-purple-700 font-bold block mb-1">
                            Year {pair.year_1} ({pair.question_number})
                          </span>
                          <p className="text-slate-800 font-medium">
                            &quot;{pair.question_text}&quot;
                          </p>
                        </div>

                        <div className="bg-white p-3 rounded-lg border border-purple-150">
                          <span className="text-[10px] font-mono text-purple-700 font-bold block mb-1">
                            Year {pair.year_2} ({pair.similar_question_number})
                          </span>
                          <p className="text-slate-800 font-medium">
                            &quot;{pair.similar_question_text}&quot;
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: REPEATED TOPICS */}
          {activeTab === "topics" && (
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
              <div className="pb-3 border-b border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <span>Topic Recurrence Frequency (2022 - 2026 Archive)</span>
                </h3>
                <p className="text-[11px] text-slate-500">
                  Ranking syllabus concepts by annual consistency and total question density
                </p>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-lg">
                <table className="w-full text-xs text-left border-collapse">
                  <thead className="bg-slate-100 font-mono text-slate-700">
                    <tr>
                      <th className="p-3 border-b border-slate-200">Discrete Mathematics Topic</th>
                      <th className="p-3 border-b border-slate-200">Years Active</th>
                      <th className="p-3 border-b border-slate-200">Annual Recurrence</th>
                      <th className="p-3 border-b border-slate-200">Total Questions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {repData?.repeated_topics?.map((rt: any, idx: number) => (
                      <tr key={idx} className="hover:bg-slate-50 transition-colors">
                        <td className="p-3 font-semibold text-slate-900 flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                          <span>{rt.topic}</span>
                        </td>
                        <td className="p-3 font-mono text-slate-600">
                          {rt.years_appeared?.join(", ")}
                        </td>
                        <td className="p-3 font-mono">
                          <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 font-bold border border-emerald-200">
                            {rt.appearance_ratio} ({rt.recurrence_rate_pct}%)
                          </span>
                        </td>
                        <td className="p-3 font-mono font-bold text-slate-900">
                          {rt.total_questions} Questions
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Viva Help Section */}
          <WhyThisResult
            concept="Equivalence Relations & Partitions of Questions"
            question="How does repetition detection apply Equivalence Relations?"
            explanation="Exact repetition defines an equivalence relation R_equiv on Q: (q1, q2) ∈ R_equiv iff normalized(q1) = normalized(q2). This relation is reflexive (q ∼ q), symmetric (q1 ∼ q2 ⇒ q2 ∼ q1), and transitive (q1 ∼ q2 ∧ q2 ∼ q3 ⇒ q1 ∼ q3). Each set of repeated questions forms an Equivalence Class [q] that partitions the question database."
            formula="q1 R_equiv q2 ⇔ norm(q1) = norm(q2) ⇒ Q / R_equiv is a Partition"
            vivaTip="Quote Theorem 2 from Equivalence Relations lecture notes: Equivalence classes form a partition of the underlying set S."
          />
        </main>
      </div>
    </div>
  );
}
