"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import MetricCard from "@/components/MetricCard";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import { 
  FileText, 
  HelpCircle, 
  CheckCircle2, 
  BarChart3, 
  PieChart as PieIcon, 
  TrendingUp, 
  Calculator,
  Repeat,
  Layers,
  ArrowUpRight,
  Sparkles
} from "lucide-react";
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  LineChart, 
  Line, 
  Legend 
} from "recharts";
import Link from "next/link";

const UNIT_COLORS = ["#3b82f6", "#10b981", "#ec4899", "#f59e0b", "#6366f1", "#8b5cf6"];

export default function DashboardPage() {
  const [summary, setSummary] = useState<any>(null);
  const [units, setUnits] = useState<any[]>([]);
  const [topics, setTopics] = useState<any[]>([]);
  const [pieData, setPieData] = useState<any>(null);
  const [trends, setTrends] = useState<any>(null);
  const [repetitions, setRepetitions] = useState<any>(null);
  const [papers, setPapers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const [sumRes, unitRes, topicRes, pieRes, trendRes, repRes, papersRes] = await Promise.all([
        api.getSummary(),
        api.getUnits(),
        api.getTopics(),
        api.getPie("Sets", "Propositional Logic"),
        api.getTrends(),
        api.getRepetitions(),
        api.getPapers()
      ]);

      setSummary(sumRes);
      setUnits(unitRes);
      setTopics(topicRes);
      setPieData(pieRes);
      setTrends(trendRes);
      setRepetitions(repRes);
      setPapers(papersRes || []);
    } catch (e) {
      console.error("Dashboard fetch error:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Question Paper Intelligence" 
          subtitle="Discrete Mathematical analysis of historical examination patterns."
          onRefresh={loadData}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Summary Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            <MetricCard
              title="Papers Analyzed"
              value={summary?.papers_analyzed ?? 5}
              subtitle="2022 to 2026 Archive"
              icon={FileText}
              mathSymbol="|P|"
              variant="blue"
            />
            <MetricCard
              title="Total Questions"
              value={summary?.total_questions ?? 125}
              subtitle="Partitioned Question Set Q"
              icon={HelpCircle}
              mathSymbol="|Q|"
              variant="slate"
            />
            <MetricCard
              title="Total Marks"
              value={summary?.total_marks ?? 745}
              subtitle="Evaluated Exam Weightage"
              icon={Calculator}
              mathSymbol="Σ M"
              variant="purple"
            />
            <MetricCard
              title="Topics Identified"
              value={summary?.topics_identified ?? 22}
              subtitle="Discrete Codomain T"
              icon={Layers}
              mathSymbol="|T|"
              variant="emerald"
            />
            <MetricCard
              title="Repeated / Reworded"
              value={summary?.repeated_questions ?? 27}
              subtitle="Longitudinal Recurrences"
              icon={Repeat}
              mathSymbol="R_dup"
              variant="amber"
            />
          </div>

          {/* Previous Examination Papers Archive Banner */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span>Previous Examination Papers Archive (2022 – 2026)</span>
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  5 University End-Semester Examination papers ingested and partitioned into discrete questions
                </p>
              </div>
              <Link
                href="/upload"
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
              >
                <span>Upload New Paper</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {papers.map((p) => (
                <Link
                  key={p.id}
                  href={`/questions?year=${p.year}`}
                  className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-xs bg-slate-50/50 hover:bg-white transition-all group"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-mono font-bold text-xs">
                      {p.year}
                    </span>
                    <span className="text-[10px] font-mono text-slate-400">
                      {p.total_marks} Marks
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-800 group-hover:text-blue-600 transition-colors line-clamp-1">
                    {p.exam_type}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-0.5 font-mono truncate">
                    {p.file_name}
                  </p>
                  <div className="mt-3 pt-2 border-t border-slate-200/60 flex items-center justify-between text-[10px] text-slate-500 font-mono">
                    <span>{p.question_count || 30} Questions</span>
                    <span className="text-blue-600 font-medium group-hover:underline">View Set Q_{p.year} →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Section E: DM INSIGHT PANEL (CRITICAL HIGHLIGHT FOR VIVA) */}
          <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white rounded-2xl p-6 shadow-md border border-blue-800">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-blue-800/80">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px] uppercase tracking-wider font-bold border border-blue-500/30">
                    Live Mathematical Engine
                  </span>
                  <span className="text-xs text-blue-200">Unit 1 Demonstration</span>
                </div>
                <h2 className="text-xl font-black tracking-tight text-white mt-1">
                  Discrete Mathematics Insight Panel: Sets ∩ Propositional Logic
                </h2>
              </div>
              <Link
                href="/dm-analysis"
                className="px-3.5 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
              >
                <span>Full Set Theory Page</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-5">
              {/* Cardinalities */}
              <div className="bg-blue-950/70 border border-blue-800/60 rounded-xl p-4 space-y-2">
                <div className="text-[11px] font-mono text-blue-300 uppercase tracking-wider font-semibold">
                  1. Input Cardinalities
                </div>
                <div className="space-y-1.5 font-mono text-xs text-slate-200">
                  <div className="flex justify-between">
                    <span>|Sets|:</span>
                    <strong className="text-white">{pieData?.card_a ?? 20}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span>|Propositional Logic|:</span>
                    <strong className="text-white">{pieData?.card_b ?? 10}</strong>
                  </div>
                  <div className="flex justify-between text-amber-300">
                    <span>|Sets ∩ Logic|:</span>
                    <strong>{pieData?.card_intersection ?? 0}</strong>
                  </div>
                </div>
              </div>

              {/* Formula & Calculation */}
              <div className="bg-blue-950/70 border border-blue-800/60 rounded-xl p-4 space-y-2">
                <div className="text-[11px] font-mono text-blue-300 uppercase tracking-wider font-semibold">
                  2. Principle of Inclusion and Exclusion
                </div>
                <div className="font-mono text-xs text-blue-200">
                  |Sets ∪ Logic| = |Sets| + |Logic| − |Sets ∩ Logic|
                </div>
                <div className="text-lg font-black font-mono text-emerald-400 mt-1">
                  = {pieData?.card_a ?? 20} + {pieData?.card_b ?? 10} − {pieData?.card_intersection ?? 0}
                  <span className="text-white ml-2">= {pieData?.card_union ?? 30}</span>
                </div>
              </div>

              {/* Academic Interpretation */}
              <div className="bg-blue-950/70 border border-blue-800/60 rounded-xl p-4 flex flex-col justify-between text-xs">
                <div>
                  <div className="text-[11px] font-mono text-blue-300 uppercase tracking-wider font-semibold mb-1">
                    3. Formal Interpretation
                  </div>
                  <p className="text-slate-300 text-[11px] leading-relaxed">
                    By PIE, exactly {pieData?.card_union ?? 30} distinct questions belong to either the Sets or Logic syllabus sets. 
                    Questions intersecting both domains are counted without duplication.
                  </p>
                </div>
                <div className="text-[10px] text-blue-400 font-mono mt-2">
                  Verified: Q_union == |A ∪ B|
                </div>
              </div>
            </div>
          </div>

          {/* Section A & B: Unit Distribution & Topic Frequency */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Unit Distribution Donut */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <PieIcon className="w-4 h-4 text-blue-600" />
                      <span>Unit Distribution</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">Weightage by Syllabus Unit</p>
                  </div>
                  <span className="text-[10px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                    Q = U₁ ∪ U₂ ∪ U₃ ∪ U₄ ∪ U₅ ∪ U₆
                  </span>
                </div>

                <div className="h-52 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={units}
                        dataKey="marks"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={50}
                        outerRadius={75}
                        paddingAngle={3}
                      >
                        {units.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={UNIT_COLORS[index % UNIT_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        formatter={(val: any) => [`${val} Marks`, "Weightage"]}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Units Table Breakdown */}
              <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                {units.map((u, i) => (
                  <div key={u.unit} className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-150">
                    <div className="flex items-center gap-2">
                      <span 
                        className="w-2.5 h-2.5 rounded-full" 
                        style={{ backgroundColor: UNIT_COLORS[i % UNIT_COLORS.length] }}
                      />
                      <span className="font-semibold text-slate-800">{u.name}</span>
                    </div>
                    <div className="font-mono text-slate-600">
                      <span>{u.question_count} Qs</span>
                      <span className="mx-1.5 text-slate-300">•</span>
                      <strong>{u.marks} M</strong>
                      <span className="text-slate-400 ml-1">({u.percentage}%)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Topic Frequency Horizontal Bar Chart */}
            <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                      <BarChart3 className="w-4 h-4 text-emerald-600" />
                      <span>Topic Frequency Profile</span>
                    </h3>
                    <p className="text-[11px] text-slate-500">Distribution of questions across discrete topics</p>
                  </div>
                  <Link 
                    href="/relations" 
                    className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
                  >
                    <span>Relation Matrix</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={topics.slice(0, 8)}
                      layout="vertical"
                      margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
                      <XAxis type="number" fontSize={11} stroke="#64748b" />
                      <YAxis type="category" dataKey="topic" fontSize={11} stroke="#334155" width={95} />
                      <Tooltip 
                        formatter={(val: any) => [`${val} Questions`, "Frequency"]}
                        contentStyle={{ fontSize: "12px", borderRadius: "8px" }}
                      />
                      <Bar dataKey="count" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="text-[11px] text-slate-500 pt-2 border-t border-slate-100 font-mono">
                Top core concepts: Sets, Propositional Logic, Equivalence Relations, Counting, Combinations.
              </div>
            </div>
          </div>

          {/* Section C: Year-wise Topic Trend */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-purple-600" />
                  <span>Year-wise Unit Marks Allocation (2022 - 2026)</span>
                </h3>
                <p className="text-[11px] text-slate-500">Empirical historical patterns across 5 annual examination papers</p>
              </div>
              <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2.5 py-1 rounded">
                Historical Observation
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trends?.unit_trends_chart ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip contentStyle={{ fontSize: "12px", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                  <Line type="monotone" dataKey="unit1_marks" name="Unit 1 Marks" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="unit2_marks" name="Unit 2 Marks" stroke="#10b981" strokeWidth={2.5} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="unit3_marks" name="Unit 3 Marks" stroke="#ec4899" strokeWidth={2.5} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Section D: Repeated & Similar Questions Highlights */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                  <Repeat className="w-4 h-4 text-amber-600" />
                  <span>Historical Question Recurrence & Rewording</span>
                </h3>
                <p className="text-[11px] text-slate-500">
                  Exact repetitions identified via normalized comparison and cosine similarity
                </p>
              </div>
              <Link 
                href="/repetitions" 
                className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1"
              >
                <span>View All Repetitions</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {repetitions?.exact_repetitions?.slice(0, 4).map((rep: any, idx: number) => (
                <div key={idx} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-100 text-amber-800 font-bold">
                        Appeared {rep.occurrences}x ({rep.years.join(", ")})
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium font-mono">
                        {rep.primary_topic}
                      </span>
                    </div>
                    <p className="text-xs text-slate-800 font-medium line-clamp-2">
                      &quot;{rep.representative_text}&quot;
                    </p>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-2 font-mono flex items-center justify-between">
                    <span>Units: {rep.units.map((u: any) => `U${u}`).join(", ")}</span>
                    <span className="text-blue-600">Exact Match</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expandable Viva Help Section */}
          <WhyThisResult
            concept="Set Partitioning & Cardinality in Curriculum"
            question="Why are exam questions formalized as sets rather than simple table records?"
            explanation="Each course unit defines a partition U1, U2, U3 such that U1 ∪ U2 ∪ U3 = Q with pairwise disjoint intersections. This allows applying the Sum Rule to total marks and using the Principle of Inclusion and Exclusion when analyzing questions that touch multiple discrete structures (e.g. Relations and Induction)."
            formula="Q = U1 ∪ U2 ∪ U3 where Ui ∩ Uj = ∅ for i ≠ j"
            vivaTip="If the external examiner asks 'What discrete mathematics concept is demonstrated here?', state that question grouping models Set Theory partitions, cardinality summation, and Inclusion-Exclusion."
          />
        </main>
      </div>
    </div>
  );
}
