"use client";

import { useEffect, useState, use } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import Link from "next/link";
import { 
  ArrowLeft, 
  Save, 
  HelpCircle, 
  Tag, 
  Network, 
  Layers, 
  Repeat, 
  CheckCircle2, 
  Edit3,
  Calendar,
  Hash,
  AlertCircle
} from "lucide-react";

export default function QuestionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const questionId = resolvedParams.id;

  const [question, setQuestion] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Editable fields state
  const [text, setText] = useState("");
  const [marks, setMarks] = useState(5);
  const [unit, setUnit] = useState(1);
  const [primaryTopic, setPrimaryTopic] = useState("");
  const [subtopics, setSubtopics] = useState("");
  const [difficulty, setDifficulty] = useState("Medium");
  const [qType, setQType] = useState("Theoretical");

  const loadQuestion = async () => {
    try {
      setLoading(true);
      const data = await api.getQuestion(questionId);
      setQuestion(data);
      setText(data.question_text);
      setMarks(data.marks);
      setUnit(data.unit);
      setPrimaryTopic(data.primary_topic || "");
      setSubtopics(data.subtopics || "");
      setDifficulty(data.difficulty || "Medium");
      setQType(data.question_type || "Theoretical");
    } catch (e) {
      console.error("Failed to load question details:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuestion();
  }, [questionId]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateQuestion(questionId, {
        question_text: text,
        marks,
        unit,
        primary_topic: primaryTopic,
        subtopics,
        difficulty,
        question_type: qType
      });
      setSaveSuccess(true);
      setEditing(false);
      setTimeout(() => setSaveSuccess(false), 3000);
      loadQuestion();
    } catch (e) {
      alert("Failed to update question");
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Question Element Inspection" 
          subtitle="Detailed Discrete Mathematical profile, relations, and set memberships."
        />

        <main className="p-6 space-y-6 max-w-5xl mx-auto w-full">
          {/* Back link */}
          <Link
            href="/questions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Question Explorer</span>
          </Link>

          {saveSuccess && (
            <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Question record updated successfully in database.</span>
            </div>
          )}

          {loading ? (
            <div className="p-12 text-center text-slate-400 font-mono text-xs">
              Loading question element...
            </div>
          ) : !question ? (
            <div className="p-12 text-center text-rose-600 bg-white rounded-xl border border-slate-200 text-xs">
              Question not found.
            </div>
          ) : (
            <div className="space-y-6">
              {/* Main Question Card / Edit Form */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-sm font-bold px-2.5 py-1 rounded bg-slate-900 text-white">
                      {question.question_number}
                    </span>
                    <span className="text-xs font-bold text-slate-700 bg-blue-50 text-blue-800 px-2 py-0.5 rounded border border-blue-200 font-mono">
                      ID: {question.id}
                    </span>
                  </div>

                  <button
                    onClick={() => setEditing(!editing)}
                    className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold cursor-pointer transition-colors"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{editing ? "Cancel Editing" : "Edit Question"}</span>
                  </button>
                </div>

                {editing ? (
                  <form onSubmit={handleSave} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">
                        Question Statement Text
                      </label>
                      <textarea
                        rows={4}
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="w-full text-xs p-2.5 border border-slate-300 rounded-md focus:outline-blue-500 font-sans"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Marks
                        </label>
                        <input
                          type="number"
                          value={marks}
                          onChange={(e) => setMarks(parseInt(e.target.value) || 5)}
                          className="w-full p-2 border border-slate-300 rounded-md font-mono"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Course Unit
                        </label>
                        <select
                          value={unit}
                          onChange={(e) => setUnit(parseInt(e.target.value) || 1)}
                          className="w-full p-2 border border-slate-300 rounded-md"
                        >
                          <option value={1}>Unit 1: Set Theory &amp; Logic</option>
                          <option value={2}>Unit 2: Relations &amp; Functions</option>
                          <option value={3}>Unit 3: Counting &amp; Combinatorics</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Primary Topic
                        </label>
                        <input
                          type="text"
                          value={primaryTopic}
                          onChange={(e) => setPrimaryTopic(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-md"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Subtopics (Comma separated)
                        </label>
                        <input
                          type="text"
                          value={subtopics}
                          onChange={(e) => setSubtopics(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-md"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Difficulty
                        </label>
                        <select
                          value={difficulty}
                          onChange={(e) => setDifficulty(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-md"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1">
                          Question Type
                        </label>
                        <select
                          value={qType}
                          onChange={(e) => setQType(e.target.value)}
                          className="w-full p-2 border border-slate-300 rounded-md"
                        >
                          <option value="Theoretical">Theoretical</option>
                          <option value="Analytical">Analytical</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditing(false)}
                        className="px-3 py-1.5 border border-slate-300 rounded-md text-slate-600 text-xs font-semibold"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex items-center gap-1.5 px-4 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Changes</span>
                      </button>
                    </div>
                  </form>
                ) : (
                  <div>
                    <h3 className="text-base font-semibold text-slate-900 leading-relaxed">
                      &quot;{question.question_text}&quot;
                    </h3>

                    {/* Metadata Badges */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-4 pt-4 border-t border-slate-100 text-xs">
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Exam Session</span>
                        <span className="font-semibold text-slate-800">{question.year} • {question.semester}</span>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Marks Assigned</span>
                        <span className="font-mono font-bold text-slate-800">{question.marks} Marks</span>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Unit &amp; Topic</span>
                        <span className="font-semibold text-blue-700">Unit {question.unit}: {question.primary_topic}</span>
                      </div>
                      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Classification</span>
                        <span className="font-semibold text-slate-800">{question.difficulty} • {question.question_type}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Set Memberships Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-purple-600" />
                  <span>Set Theory Memberships (x ∈ S)</span>
                </h3>
                <div className="space-y-2">
                  {question.set_memberships?.map((sm: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        <span className="font-mono font-bold text-slate-800">{sm.set_symbol}</span>
                        <span className="text-slate-600">({sm.set_name})</span>
                      </div>
                      <span className="font-mono text-emerald-700 font-bold text-xs bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                        {question.id} ∈ {sm.set_symbol}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Binary Relations Card */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                  <Network className="w-4 h-4 text-indigo-600" />
                  <span>Binary Relation Ordered Pairs (R ⊆ Q × T)</span>
                </h3>
                <p className="text-xs text-slate-500 mb-3">
                  This question element participates in the following valid relation tuples:
                </p>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <span className="px-2.5 py-1 rounded bg-indigo-50 text-indigo-900 border border-indigo-200 font-bold">
                    ({question.id}, {question.primary_topic}) ∈ R
                  </span>
                  {question.topics?.map((t: any) => (
                    <span key={t.id} className="px-2.5 py-1 rounded bg-slate-100 text-slate-800 border border-slate-200">
                      ({question.id}, {t.topic_name}) ∈ R
                    </span>
                  ))}
                </div>
              </div>

              {/* Similar Questions & Exact Recurrences */}
              <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-3 flex items-center gap-2">
                  <Repeat className="w-4 h-4 text-amber-600" />
                  <span>Historical Recurrences &amp; Cosine Similarities</span>
                </h3>

                {question.similar_questions?.length === 0 ? (
                  <p className="text-xs text-slate-500 font-mono py-2">
                    No high-similarity historical recurrence detected for this specific question.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {question.similar_questions?.map((sim: any) => (
                      <div key={sim.id} className="p-3 rounded-lg bg-amber-50/50 border border-amber-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-mono font-bold text-amber-900">
                              {sim.question_number} ({sim.year})
                            </span>
                            <span className="px-1.5 py-0.5 rounded bg-amber-200/80 text-amber-900 font-mono text-[10px] font-bold">
                              {sim.similarity_type}
                            </span>
                          </div>
                          <p className="text-slate-800 font-medium">
                            &quot;{sim.question_text}&quot;
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="font-mono text-sm font-black text-amber-800">
                            {sim.similarity_score}%
                          </span>
                          <span className="text-[10px] text-slate-500 block">Similarity</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Viva Help Note */}
              <WhyThisResult
                concept="Question Metadata as Ordered Pairs"
                question="Why is this question an ordered pair (q, t) in relation R?"
                explanation="In discrete mathematics, a binary relation between sets Q and T is a subset of the Cartesian product Q × T. If question q assesses topic t, the pair (q, t) is an element of R. When represented in the zero-one relation matrix MR, entry MR[q, t] = 1."
                formula="(q, t) ∈ R ⊆ Q × T ⇔ MR[q, t] = 1"
                vivaTip="Explain to the examiner that manual editing updates both the database record and recalculates the membership in relation R."
              />
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
