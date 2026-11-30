"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  BookOpen, 
  ArrowUpRight, 
  Layers, 
  Hash, 
  Tag, 
  CheckCircle,
  HelpCircle,
  Clock,
  FileText
} from "lucide-react";

export default function QuestionsPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedUnit, setSelectedUnit] = useState<string>("");
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("");
  const [topics, setTopics] = useState<any[]>([]);

  const loadQuestions = async () => {
    try {
      setLoading(true);
      const params: any = {};
      if (search) params.search = search;
      if (selectedYear) params.year = parseInt(selectedYear);
      if (selectedUnit) params.unit = parseInt(selectedUnit);
      if (selectedTopic) params.topic = selectedTopic;
      if (selectedDifficulty) params.difficulty = selectedDifficulty;

      const [qRes, tRes] = await Promise.all([
        api.getQuestions(params),
        api.getTopics()
      ]);
      setQuestions(qRes);
      setTopics(tRes);
    } catch (e) {
      console.error("Failed to load questions:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestions();
  }, [selectedYear, selectedUnit, selectedTopic, selectedDifficulty]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loadQuestions();
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Question Explorer" 
          subtitle="Query, filter, and inspect Discrete Mathematics examination elements."
          onRefresh={loadQuestions}
        />

        <main className="p-6 space-y-6 max-w-7xl mx-auto w-full">
          {/* Header & Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-800 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <span>Partitioned Question Repository Q</span>
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Showing {questions.length} questions mapped in the discrete curriculum database
                </p>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search question text or keywords..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-md w-64 md:w-80 bg-white focus:outline-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-semibold cursor-pointer"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Quick Previous Papers Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs pt-1 border-t border-slate-100">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider shrink-0 flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-blue-600" />
                Previous Papers:
              </span>
              <button
                type="button"
                onClick={() => setSelectedYear("")}
                className={`px-2.5 py-1 rounded-md text-xs transition-colors shrink-0 ${
                  !selectedYear
                    ? "bg-slate-900 text-white font-bold"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                All Papers
              </button>
              {["2026", "2025", "2024", "2023", "2022"].map((yr) => (
                <button
                  type="button"
                  key={yr}
                  onClick={() => setSelectedYear(selectedYear === yr ? "" : yr)}
                  className={`px-2.5 py-1 rounded-md text-xs transition-colors shrink-0 flex items-center gap-1 ${
                    selectedYear === yr
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <FileText className="w-3 h-3" />
                  <span>{yr} EndSem</span>
                </button>
              ))}
            </div>

            {/* Filter Controls */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 border-t border-slate-100 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Exam Year
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full p-1.5 border border-slate-300 rounded-md bg-white text-xs"
                >
                  <option value="">All Years (2022 - 2026)</option>
                  <option value="2022">2022</option>
                  <option value="2023">2023</option>
                  <option value="2024">2024</option>
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Course Unit
                </label>
                <select
                  value={selectedUnit}
                  onChange={(e) => setSelectedUnit(e.target.value)}
                  className="w-full p-1.5 border border-slate-300 rounded-md bg-white text-xs"
                >
                  <option value="">All Units</option>
                  <option value="1">Unit 1: Set Theory &amp; Logic</option>
                  <option value="2">Unit 2: Relations &amp; Functions</option>
                  <option value="3">Unit 3: Counting Principles</option>
                  <option value="4">Unit 4: Modular Arithmetic</option>
                  <option value="5">Unit 5: Graph Theory</option>
                  <option value="6">Unit 6: Trees</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Primary Topic
                </label>
                <select
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full p-1.5 border border-slate-300 rounded-md bg-white text-xs"
                >
                  <option value="">All Topics</option>
                  {topics.map((t) => (
                    <option key={t.topic} value={t.topic}>
                      {t.topic} ({t.count})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                  Difficulty Level
                </label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full p-1.5 border border-slate-300 rounded-md bg-white text-xs"
                >
                  <option value="">All Difficulties</option>
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
              </div>
            </div>
          </div>

          {/* Question List Cards */}
          {loading ? (
            <div className="p-12 text-center text-slate-400 text-xs font-mono">
              Loading questions from discrete mathematical database...
            </div>
          ) : questions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-500 text-xs">
              No questions found matching the selected filter criteria.
            </div>
          ) : (
            <div className="space-y-3">
              {questions.map((q) => {
                const unitColors: Record<number, string> = {
                  1: "bg-blue-50 text-blue-700 border-blue-200",
                  2: "bg-emerald-50 text-emerald-700 border-emerald-200",
                  3: "bg-pink-50 text-pink-700 border-pink-200",
                  4: "bg-amber-50 text-amber-700 border-amber-200",
                  5: "bg-indigo-50 text-indigo-700 border-indigo-200",
                  6: "bg-purple-50 text-purple-700 border-purple-200",
                };

                return (
                  <div
                    key={q.id}
                    className="bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-4 transition-all shadow-xs group"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2 pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900 text-white">
                          {q.question_number}
                        </span>
                        <span className={`text-[10px] font-mono px-2 py-0.5 rounded border font-semibold ${unitColors[q.unit] || "bg-slate-100"}`}>
                          Unit {q.unit}
                        </span>
                        <span className="text-xs font-bold text-slate-700">
                          {q.primary_topic}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-xs text-slate-500 font-mono">
                        <span>{q.year}</span>
                        <span>•</span>
                        <strong>{q.marks} Marks</strong>
                        <span>•</span>
                        <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                          {q.difficulty}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-slate-800 leading-relaxed font-normal">
                      &quot;{q.question_text}&quot;
                    </p>

                    <div className="flex items-center justify-between mt-3 pt-2 text-[11px] text-slate-400">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Tag className="w-3 h-3 text-slate-400" />
                        {q.subtopics ? (
                          q.subtopics.split(",").map((tag: string, i: number) => (
                            <span
                              key={i}
                              className="px-1.5 py-0.5 rounded bg-slate-50 text-slate-600 border border-slate-200 text-[10px]"
                            >
                              {tag.trim()}
                            </span>
                          ))
                        ) : (
                          <span className="text-[10px] text-slate-400 font-mono">Core</span>
                        )}
                      </div>

                      <Link
                        href={`/questions/${q.id}`}
                        className="text-blue-600 hover:text-blue-800 font-bold flex items-center gap-1 transition-colors text-xs"
                      >
                        <span>Inspect Question Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Viva Help */}
          <WhyThisResult
            concept="Set Membership (x ∈ S) & Subsets"
            question="How does question filtering relate to Set Theory?"
            explanation="Every filtered question view is a set intersection operation. For example, filtering by (Year = 2025) ∩ (Unit = 2) returns the mathematical intersection subset { q ∈ Q | year(q) = 2025 ∧ unit(q) = 2 }."
            formula="Filtered_Q = Q_year ∩ Q_unit ∩ Q_topic"
            vivaTip="Demonstrates set-theoretic filtering and subtopic multi-tagging as subset relations."
          />
        </main>
      </div>
    </div>
  );
}
