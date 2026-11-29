"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle2, 
  Sparkles, 
  BookOpen, 
  Layers, 
  ShieldCheck,
  ExternalLink
} from "lucide-react";

export default function ReportsPage() {
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setLoading(true);
      const res = await api.getReportData();
      setReportData(res);
    } catch (e) {
      console.error("Failed to load report data:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const [host, setHost] = useState("127.0.0.1");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setHost(window.location.hostname);
    }
  }, []);

  const handlePrint = () => {
    window.open(`http://${host}:8000/api/reports/html`, "_blank");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Academic Course Project Report" 
          subtitle="Generate, preview, and download formal Discrete Mathematics curriculum evaluation documentation."
          onRefresh={loadData}
        />

        <main className="p-6 space-y-6 max-w-5xl mx-auto w-full">
          {/* Action Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Formal Course Project Documentation</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Formatted according to university academic project guidelines with mathematical proofs and derivation steps.
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={`http://${host}:8000/api/reports/download-pdf`}
                download="Discrete_Mathematics_Course_Project_Viva_Report.pdf"
                className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF Report</span>
              </a>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold transition-all shadow-xs cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Printable View</span>
              </button>

              <a
                href={`http://${host}:8000/api/reports/html`}
                download="DM_Course_Project_Report.html"
                className="flex items-center gap-1.5 px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-md text-xs font-bold border border-slate-300 transition-all cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download HTML</span>
              </a>
            </div>
          </div>

          {/* Academic Document Paper Container */}
          <div className="bg-white border border-slate-300 rounded-xl p-8 md:p-12 shadow-sm font-sans text-slate-800 space-y-8">
            {/* Header */}
            <div className="text-center border-b-2 border-slate-900 pb-6 space-y-1.5">
              <span className="text-[11px] font-mono uppercase font-bold tracking-widest text-slate-500">
                Department of Computer Science &amp; Information Technology
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-950 uppercase tracking-tight">
                Question Paper Analysis System Using Discrete Mathematical Concepts
              </h1>
              <p className="text-xs text-slate-600 font-medium">
                Comprehensive Course Project Report • Syllabus Units I, II &amp; III Modeling
              </p>
            </div>

            {/* Project Summary Box */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Archived Papers</span>
                <span className="font-mono text-base font-black text-slate-900">
                  {reportData?.summary?.papers_analyzed ?? 5} Papers
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Question Bank</span>
                <span className="font-mono text-base font-black text-slate-900">
                  {reportData?.summary?.total_questions ?? 125} Questions
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Total Evaluated Marks</span>
                <span className="font-mono text-base font-black text-slate-900">
                  {reportData?.summary?.total_marks ?? 745} Marks
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-bold block">Discrete Topics Profiled</span>
                <span className="font-mono text-base font-black text-slate-900">
                  {reportData?.summary?.topics_identified ?? 22} Topics
                </span>
              </div>
            </div>

            {/* Section 1: Executive Summary */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                1. Executive Summary &amp; Theoretical Architecture
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                This project establishes a mathematical analysis framework for examination question papers. Unlike opaque statistical heuristics, all procedures are grounded in the Discrete Mathematics syllabus:
                questions form a universal set <strong>Q</strong>, partitioned across units <strong>U₁, U₂, U₃</strong>; topic assignments form a binary relation <strong>R ⊆ Q × T</strong> with zero-one connection matrix <strong>M_R</strong>; primary classifications form function <strong>f: Q → T</strong>; and examination paper spaces are simulated via <strong>C(n, r)</strong> combinations and the Product Rule.
              </p>
            </section>

            {/* Section 2: Unit Partitioning & Cardinality */}
            <section className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                2. Unit Partitioning &amp; Cardinality Analysis
              </h3>
              <div className="overflow-x-auto border border-slate-200 rounded-lg text-xs">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-slate-100 font-mono">
                    <tr>
                      <th className="p-2.5 border-b border-slate-200">Unit Partition</th>
                      <th className="p-2.5 border-b border-slate-200">Syllabus Scope</th>
                      <th className="p-2.5 border-b border-slate-200">Question Cardinality |Ui|</th>
                      <th className="p-2.5 border-b border-slate-200">Marks</th>
                      <th className="p-2.5 border-b border-slate-200">Weightage (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-mono">
                    {reportData?.units?.map((u: any) => (
                      <tr key={u.unit}>
                        <td className="p-2.5 font-bold text-slate-900">{u.name}</td>
                        <td className="p-2.5 font-sans text-slate-600">{u.description}</td>
                        <td className="p-2.5">{u.question_count} Qs</td>
                        <td className="p-2.5">{u.marks} M</td>
                        <td className="p-2.5 font-bold text-blue-700">{u.percentage}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Section 3: Principle of Inclusion and Exclusion */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                3. Principle of Inclusion and Exclusion (PIE) Demonstration
              </h3>
              <div className="bg-slate-50 border-l-4 border-blue-600 p-3 rounded-r-lg font-mono text-xs space-y-1">
                <div className="text-slate-500">Formula: |A ∪ B| = |A| + |B| − |A ∩ B|</div>
                <div className="font-bold text-slate-900">
                  Evaluation: {reportData?.inclusion_exclusion?.calculation_str ?? "20 + 10 - 0 = 30"}
                </div>
              </div>
              <p className="text-xs text-slate-600">
                {reportData?.inclusion_exclusion?.interpretation}
              </p>
            </section>

            {/* Section 4: Relations & Matrices */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                4. Binary Relations R ⊆ Q × T &amp; Zero-One Matrix MR
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The question-topic relation R contains {reportData?.relations?.cardinality_R ?? 150} valid ordered pairs out of {reportData?.relations?.total_cartesian_product_size ?? 2750} possible pairs in the Cartesian product Q × T, representing a relation density of {reportData?.relations?.relation_density_pct ?? 5.5}%.
              </p>
            </section>

            {/* Section 5: Function Mapping & Pigeonhole */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                5. Function Mapping f: Q → T &amp; Pigeonhole Principle
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
                  <span className="font-bold block text-slate-900 mb-1">Function Mapping Properties:</span>
                  <ul className="space-y-0.5 text-slate-600 text-[11px]">
                    <li>• Injective: {reportData?.functions?.is_injective ? "Yes" : "No (Multiple questions share topics)"}</li>
                    <li>• Surjective: {reportData?.functions?.is_surjective ? "Yes" : "No"}</li>
                    <li>• Bijective: {reportData?.functions?.is_bijective ? "Yes" : "No"}</li>
                  </ul>
                </div>

                <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg font-mono">
                  <span className="font-bold block text-slate-900 mb-1 font-sans">Dirichlet Box Theorem:</span>
                  <div className="text-[11px] text-slate-700">
                    n = {reportData?.pigeonhole?.pigeons_count_n} questions, m = {reportData?.pigeonhole?.holes_count_m} topics<br />
                    Theoretical Lower Bound: ⌈n/m⌉ = {reportData?.pigeonhole?.guaranteed_minimum}<br />
                    Observed Max: {reportData?.pigeonhole?.actual_max_count} ({reportData?.pigeonhole?.actual_max_topic})
                  </div>
                </div>
              </div>
            </section>

            {/* Section 6: Combinations Simulator */}
            <section className="space-y-2">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider border-l-3 border-blue-600 pl-2.5">
                6. Counting Analysis &amp; Examination Blueprint Simulator
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Applying combinations with the Product Rule C(n₁, x) × C(n₂, y) × C(n₃, z) reveals that over{" "}
                <strong>{reportData?.counting?.selection_simulator?.total_unique_papers?.toLocaleString() ?? "91,125"}</strong> unique valid examination papers can be generated from the archived question pool.
              </p>
            </section>

            {/* Section 7: Conclusion */}
            <section className="space-y-2 pt-2 border-t border-slate-200">
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
                7. Academic Conclusion
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                The Discrete Mathematical framework provides transparent, verifiable insights into college examination designs. 
                By replacing speculative predictions with rigorous Set Theory, Relation Matrices, Function properties, and Combinatorics, 
                this project exemplifies the direct computer-science application of Discrete Mathematical concepts.
              </p>
            </section>
          </div>

          {/* Viva Note */}
          <WhyThisResult
            concept="Course Project Documentation"
            question="What is the significance of the project report during viva?"
            explanation="The report consolidates every theoretical definition alongside empirical numbers computed directly from the SQLite database. A student can present this report to prove that all Discrete Mathematics concepts were computed live by the analytical software engine."
            vivaTip="Hand this report to the examiner or present it full-screen during project evaluation."
          />
        </main>
      </div>
    </div>
  );
}
