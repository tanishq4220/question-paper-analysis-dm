"use client";

import { useState, useRef } from "react";
import Sidebar from "@/components/Sidebar";
import TopNavbar from "@/components/TopNavbar";
import WhyThisResult from "@/components/WhyThisResult";
import { api } from "@/lib/api";
import { 
  Upload, 
  FileUp, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Sparkles,
  ArrowRight,
  Sliders,
  Check
} from "lucide-react";
import Link from "next/link";

const STEP_LABELS = [
  "Uploading File",
  "Extracting Text (PyMuPDF)",
  "Detecting Questions & Marks",
  "Classifying (Unit I / II / III)",
  "Building Binary Relations R",
  "Running Discrete Math Engine",
  "Processing Complete"
];

export default function UploadPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [year, setYear] = useState<number>(2025);
  const [semester, setSemester] = useState<string>("Semester 3");
  const [examType, setExamType] = useState<string>("End Semester Examination");
  const [subject, setSubject] = useState<string>("Discrete Mathematics");
  const [totalMarks, setTotalMarks] = useState<number>(100);

  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
      setErrorMsg(null);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setSelectedFile(e.dataTransfer.files[0]);
      setErrorMsg(null);
    }
  };

  const simulateProgress = async () => {
    for (let s = 1; s <= 6; s++) {
      setCurrentStep(s);
      await new Promise((res) => setTimeout(res, 400));
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setErrorMsg("Please select a question paper file (PDF, TXT, PNG, JPG).");
      return;
    }

    try {
      setIsProcessing(true);
      setErrorMsg(null);
      setCurrentStep(1);

      const formData = new FormData();
      formData.append("file", selectedFile);
      formData.append("year", String(year));
      formData.append("semester", semester);
      formData.append("exam_type", examType);
      formData.append("subject", subject);
      formData.append("total_marks", String(totalMarks));

      // Visual progress stepping
      const progressPromise = simulateProgress();
      const uploadPromise = api.uploadPaper(formData);

      const [_, uploadRes] = await Promise.all([progressPromise, uploadPromise]);

      setCurrentStep(7);
      setResult(uploadRes);
    } catch (err: any) {
      setErrorMsg(err.message || "Failed to process question paper.");
      setCurrentStep(0);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <TopNavbar 
          title="Upload Question Papers" 
          subtitle="Extract, segment, and mathematically map questions from university papers."
        />

        <main className="p-6 space-y-6 max-w-5xl mx-auto w-full">
          {/* Main Upload Box */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900 mb-1">
              Question Paper Ingestion Pipeline
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Upload past examination papers to extract questions, detect mark weightages, and map them to Discrete Mathematics topics.
            </p>

            <form onSubmit={handleUploadSubmit} className="space-y-6">
              {/* Drag and Drop Box */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all ${
                  selectedFile
                    ? "border-blue-400 bg-blue-50/50"
                    : "border-slate-300 hover:border-blue-400 bg-slate-50/60 hover:bg-slate-50"
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.txt,.png,.jpg,.jpeg"
                  className="hidden"
                  onChange={handleFileChange}
                />
                <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mx-auto mb-3">
                  <FileUp className="w-6 h-6" />
                </div>
                {selectedFile ? (
                  <div>
                    <span className="text-xs font-bold text-blue-900 block">
                      {selectedFile.name}
                    </span>
                    <span className="text-[11px] text-blue-600 font-mono mt-0.5 block">
                      {(selectedFile.size / 1024).toFixed(1)} KB • Ready for extraction
                    </span>
                    <span className="text-[11px] text-slate-400 mt-2 inline-block underline">
                      Click to choose a different file
                    </span>
                  </div>
                ) : (
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">
                      Drag &amp; drop question paper here, or browse files
                    </span>
                    <span className="text-[11px] text-slate-500 mt-1 block">
                      Supports PDF (PyMuPDF parser), TXT, PNG, and JPG documents
                    </span>
                  </div>
                )}
              </div>

              {/* Metadata Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Examination Year
                  </label>
                  <input
                    type="number"
                    min={2018}
                    max={2030}
                    value={year}
                    onChange={(e) => setYear(parseInt(e.target.value) || 2025)}
                    className="w-full text-xs font-mono p-2 border border-slate-300 rounded-md bg-white focus:outline-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Semester
                  </label>
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-300 rounded-md bg-white focus:outline-blue-500"
                  >
                    <option value="Semester 3">Semester 3 (Core DM)</option>
                    <option value="Semester 4">Semester 4</option>
                    <option value="Semester 1">Semester 1</option>
                    <option value="Semester 2">Semester 2</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Exam Type
                  </label>
                  <input
                    type="text"
                    value={examType}
                    onChange={(e) => setExamType(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-300 rounded-md bg-white focus:outline-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Course Subject
                  </label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full text-xs p-2 border border-slate-300 rounded-md bg-white focus:outline-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Total Paper Marks
                  </label>
                  <input
                    type="number"
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(parseInt(e.target.value) || 100)}
                    className="w-full text-xs font-mono p-2 border border-slate-300 rounded-md bg-white focus:outline-blue-500"
                    required
                  />
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isProcessing || !selectedFile}
                    className="w-full p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-xs font-bold transition-all disabled:opacity-50 cursor-pointer shadow-xs flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Processing Paper...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="w-3.5 h-3.5" />
                        <span>Process &amp; Segment Questions</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>

            {errorMsg && (
              <div className="mt-4 p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}
          </div>

          {/* Stepper Progress Section */}
          {isProcessing && (
            <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs animate-fade-in">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 mb-4 font-mono">
                Pipeline Execution Steps
              </h3>
              <div className="space-y-3">
                {STEP_LABELS.map((label, idx) => {
                  const stepNum = idx + 1;
                  const isDone = currentStep > stepNum;
                  const isCurrent = currentStep === stepNum;
                  return (
                    <div key={idx} className="flex items-center gap-3 text-xs">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${
                          isDone
                            ? "bg-emerald-600 text-white"
                            : isCurrent
                            ? "bg-blue-600 text-white animate-pulse"
                            : "bg-slate-100 text-slate-400 border border-slate-200"
                        }`}
                      >
                        {isDone ? <Check className="w-3.5 h-3.5" /> : stepNum}
                      </div>
                      <span
                        className={`font-medium ${
                          isDone
                            ? "text-slate-800"
                            : isCurrent
                            ? "text-blue-700 font-bold"
                            : "text-slate-400"
                        }`}
                      >
                        {label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Success Result View */}
          {result && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 text-emerald-950 shadow-xs animate-fade-in">
              <div className="flex items-center gap-3 mb-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <div>
                  <h3 className="font-bold text-sm text-emerald-900">
                    Question Paper Ingested Successfully
                  </h3>
                  <p className="text-xs text-emerald-700 mt-0.5">
                    {result.message}
                  </p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-emerald-200/80 flex flex-wrap items-center gap-4 text-xs font-medium">
                <Link
                  href="/questions"
                  className="px-4 py-2 bg-emerald-700 hover:bg-emerald-800 text-white rounded-md font-bold flex items-center gap-1.5 transition-colors"
                >
                  <span>Open Question Explorer</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>

                <Link
                  href="/relations"
                  className="px-3.5 py-2 bg-white text-emerald-800 border border-emerald-300 rounded-md hover:bg-emerald-100 transition-colors"
                >
                  <span>View Updated Relation Matrix</span>
                </Link>
              </div>
            </div>
          )}

          {/* Viva Note */}
          <WhyThisResult
            concept="Question Segmentation & Relation Creation"
            question="How does uploaded raw text become Discrete Mathematical relations?"
            explanation="The PyMuPDF extractor isolates each numbered question into an element q ∈ Q. The classifier then maps each question to its syllabus topic t ∈ T, creating the ordered pair (q, t) ∈ R ⊆ Q × T and updating the zero-one relation matrix M_R."
            formula="(q, t) ∈ R ⊆ Q × T"
            vivaTip="Explain that the system segments the document into a finite set Q and immediately establishes the binary relation R to the codomain T of Discrete Mathematics topics."
          />
        </main>
      </div>
    </div>
  );
}
