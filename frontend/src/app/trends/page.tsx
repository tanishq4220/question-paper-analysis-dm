"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import MetricCard from "@/components/MetricCard";
import { api } from "@/lib/api";
import { 
  TrendingUp, 
  Calendar, 
  Layers, 
  BarChart2, 
  Info, 
  ShieldAlert, 
  CheckCircle2,
  Table as TableIcon
} from "lucide-react";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  LineChart, 
  Line 
} from "recharts";

export default function TrendsPage() {
  const [trends, setTrends] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadTrends = async () => {
    try {
      setLoading(true);
      const res = await api.getTrends();
      setTrends(res);
    } catch (e) {
      console.error("Failed to load trends:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTrends();
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Historical Trends &amp; Examination Heatmap" 
          subtitle="Longitudinal curriculum patterns across 5 annual question papers (2022 - 2026)."
          onRefresh={loadTrends}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Academic Observation Notice (Constraint 22 & 41) */}
          <div className="bg-amber-50/70 border border-amber-200/80 rounded-xl p-4 text-xs flex items-start gap-3 text-amber-950">
            <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-900 uppercase tracking-wider block font-mono text-[10px]">
                Academic Ethics &amp; Scientific Methodology Notice
              </span>
              <p className="mt-0.5 text-slate-700 leading-relaxed">
                This module presents <strong>Historical Observations</strong> of curriculum distributions. 
                In compliance with rigorous mathematical standards, this system <em>does not make speculative claims</em> or declare that a specific question &quot;will definitely appear.&quot; All analytics depict verified longitudinal examination records.
              </p>
            </div>
          </div>

          {/* Unit Proportion Trends Chart */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-blue-600" />
                  <span>Annual Marks Weightage by Unit (2022 - 2026)</span>
                </h3>
                <p className="text-[11px] text-slate-500">
                  Tracking mark allocation across Unit 1 (Set/Logic), Unit 2 (Relations/Functions), and Unit 3 (Counting)
                </p>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-bold">
                5 Exam Sessions
              </span>
            </div>

            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trends?.unit_trends_chart ?? []}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="year" stroke="#64748b" fontSize={12} />
                  <YAxis stroke="#64748b" fontSize={12} />
                  <Tooltip contentStyle={{ fontSize: "12px", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }} />
                  <Bar dataKey="unit1_marks" name="Unit 1 Marks" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="unit2_marks" name="Unit 2 Marks" fill="#10b981" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="unit3_marks" name="Unit 3 Marks" fill="#ec4899" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Section 23: YEAR × TOPIC OCCURRENCE HEATMAP */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <TableIcon className="w-4 h-4 text-purple-600" />
                  <span>Year-by-Topic Historical Occurrence Heatmap</span>
                </h3>
                <p className="text-[11px] text-slate-500">
                  Rows = Examination Years (2022-2026), Columns = Discrete Mathematics Syllabus Topics
                </p>
              </div>

              {/* Legend */}
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-600">
                <span className="w-3 h-3 rounded-xs bg-slate-100 border border-slate-200 inline-block"></span> 0
                <span className="w-3 h-3 rounded-xs bg-blue-100 inline-block ml-1"></span> 1
                <span className="w-3 h-3 rounded-xs bg-blue-300 inline-block ml-1"></span> 2
                <span className="w-3 h-3 rounded-xs bg-blue-600 text-white inline-block ml-1"></span> 3+
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 rounded-lg">
              <table className="w-full text-xs text-center border-collapse">
                <thead className="bg-slate-100">
                  <tr>
                    <th className="p-2 border-r border-b border-slate-200 text-left font-mono font-bold text-slate-700 sticky left-0 bg-slate-100 z-10 min-w-[70px]">
                      Year
                    </th>
                    {trends?.topics?.slice(0, 14).map((topic: string, idx: number) => (
                      <th
                        key={idx}
                        className="p-2 border-b border-slate-200 text-[10px] font-mono text-slate-700 whitespace-nowrap min-w-[80px]"
                        title={topic}
                      >
                        <span className="truncate max-w-[80px] inline-block">{topic}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {trends?.heatmap_matrix?.map((row: any) => (
                    <tr key={row.year} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-2.5 border-r border-b border-slate-200 text-left font-mono font-bold text-slate-800 sticky left-0 bg-white z-10">
                        {row.year}
                      </td>
                      {row.cells?.slice(0, 14).map((cell: any, cIdx: number) => {
                        const cnt = cell.count;
                        const cellColor =
                          cnt === 0
                            ? "bg-white text-slate-300"
                            : cnt === 1
                            ? "bg-blue-100 text-blue-900 font-bold"
                            : cnt === 2
                            ? "bg-blue-300 text-blue-950 font-bold"
                            : "bg-blue-600 text-white font-black";

                        return (
                          <td
                            key={cIdx}
                            className={`p-2.5 border-r border-b border-slate-100 font-mono transition-colors ${cellColor}`}
                            title={`${row.year} • ${cell.topic}: ${cnt} occurrences`}
                          >
                            {cnt}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="text-[11px] text-slate-500 font-mono">
              Empirical takeaway: Core concepts such as &quot;Sets&quot;, &quot;Equivalence Relations&quot;, and &quot;Combinations&quot; maintain continuous year-on-year presence.
            </div>
          </div>

          {/* Observations Summary Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 font-mono">
              Academic Observations
            </h3>
            <ul className="space-y-1 text-xs text-slate-600">
              {trends?.observations?.map((obs: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold">•</span>
                  <span>{obs}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Viva Help Section */}
          <WhyThisResult
            concept="Empirical Pattern Modeling vs Artificial Hallucination"
            question="Why does the system avoid predicting next year's exact paper?"
            explanation="Deterministic Discrete Mathematics relies on provable truths, whereas predictive question guesswork is speculative and ethically unsuitable for university course evaluations. Instead, we model true historical frequencies, recurrence bounds via Pigeonhole principle, and combinatoric generation spaces."
            vivaTip="Emphasize scientific integrity: This project analyzes true mathematical structure rather than claiming black-box prophetic AI abilities."
          />
        </main>
      </div>
    </div>
  );
}
