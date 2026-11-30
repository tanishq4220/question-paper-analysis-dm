import initialData from "./initialData.json";

export interface Paper {
  id: string;
  year: number;
  semester: string;
  exam_type: string;
  subject: string;
  total_marks: number;
  file_name: string;
  created_at?: string;
  question_count?: number;
}

export interface Question {
  id: string;
  paper_id: string;
  question_number: string;
  question_text: string;
  marks: number;
  unit: number;
  primary_topic: string;
  subtopics: string;
  difficulty: string;
  question_type: string;
  created_at?: string;
  topics?: string[];
  paper_year?: number;
  paper_name?: string;
}

export interface Topic {
  id: string;
  name: string;
  unit: number;
  description: string;
  question_count?: number;
}

// In-memory store initialized with full seed database
let papersStore: Paper[] = (initialData.papers as any[]).map((p) => {
  const qCount = (initialData.questions as any[]).filter((q) => q.paper_id === p.id).length;
  return { ...p, question_count: qCount };
});

let questionsStore: Question[] = (initialData.questions as any[]).map((q) => {
  const paper = (initialData.papers as any[]).find((p) => p.id === q.paper_id);
  const qTopics = (initialData.question_topics as any[])
    .filter((qt) => qt.question_id === q.id)
    .map((qt) => {
      const t = (initialData.topics as any[]).find((top) => top.id === qt.topic_id);
      return t ? t.name : "";
    })
    .filter(Boolean);

  return {
    ...q,
    paper_year: paper ? paper.year : 2024,
    paper_name: paper ? paper.file_name : "Exam Paper",
    topics: qTopics.length > 0 ? qTopics : [q.primary_topic],
  };
});

let topicsStore: any[] = (initialData.topics as any[]).map((t) => {
  const count = questionsStore.filter((q) => q.primary_topic === t.name || (q.topics && q.topics.includes(t.name))).length;
  return { 
    ...t, 
    name: t.name,
    topic: t.name,
    count: count,
    question_count: count 
  };
});

let similaritiesStore: any[] = initialData.similar_questions as any[];

export const dataStore = {
  // Papers
  getPapers(): Paper[] {
    return papersStore.map((p) => {
      const count = questionsStore.filter((q) => q.paper_id === p.id).length;
      return { ...p, question_count: count };
    });
  },

  getPaperById(id: string): Paper | undefined {
    return this.getPapers().find((p) => p.id === id);
  },

  addPaper(paperData: Partial<Paper>, questions: Partial<Question>[]): Paper {
    const newPaper: Paper = {
      id: `paper-${Date.now()}`,
      year: paperData.year || new Date().getFullYear(),
      semester: paperData.semester || "Semester 3",
      exam_type: paperData.exam_type || "End Semester Examination",
      subject: paperData.subject || "Discrete Mathematics",
      total_marks: paperData.total_marks || 100,
      file_name: paperData.file_name || "Uploaded_Paper.pdf",
      created_at: new Date().toISOString(),
      question_count: questions.length,
    };

    papersStore.unshift(newPaper);

    const newQuestions: Question[] = questions.map((q, idx) => ({
      id: `Q-${newPaper.year}-${Date.now()}-${idx + 1}`,
      paper_id: newPaper.id,
      question_number: q.question_number || `Q${idx + 1}`,
      question_text: q.question_text || "Discrete Mathematics examination problem.",
      marks: q.marks || 5,
      unit: q.unit || 1,
      primary_topic: q.primary_topic || "Sets",
      subtopics: q.subtopics || q.primary_topic || "Sets",
      difficulty: q.difficulty || "Medium",
      question_type: q.question_type || "Analytical",
      created_at: new Date().toISOString(),
      paper_year: newPaper.year,
      paper_name: newPaper.file_name,
      topics: q.topics || [q.primary_topic || "Sets"],
    }));

    questionsStore = [...newQuestions, ...questionsStore];

    // Recount topics
    topicsStore = topicsStore.map((t) => {
      const count = questionsStore.filter((q) => q.primary_topic === t.name || (q.topics && q.topics.includes(t.name))).length;
      return { ...t, question_count: count };
    });

    return newPaper;
  },

  // Questions
  getQuestions(filters?: {
    search?: string;
    year?: number;
    unit?: number;
    topic?: string;
    difficulty?: string;
    paper_id?: string;
  }): Question[] {
    let result = [...questionsStore];

    if (filters) {
      if (filters.search) {
        const s = filters.search.toLowerCase();
        result = result.filter(
          (q) =>
            q.question_text.toLowerCase().includes(s) ||
            q.question_number.toLowerCase().includes(s) ||
            q.primary_topic.toLowerCase().includes(s)
        );
      }
      if (filters.year) {
        result = result.filter((q) => q.paper_year === Number(filters.year));
      }
      if (filters.unit) {
        result = result.filter((q) => q.unit === Number(filters.unit));
      }
      if (filters.topic) {
        result = result.filter(
          (q) => q.primary_topic === filters.topic || (q.topics && q.topics.includes(filters.topic!))
        );
      }
      if (filters.difficulty) {
        result = result.filter((q) => q.difficulty === filters.difficulty);
      }
      if (filters.paper_id) {
        result = result.filter((q) => q.paper_id === filters.paper_id);
      }
    }

    return result;
  },

  getQuestionById(id: string): any {
    const question = questionsStore.find((q) => q.id === id);
    if (!question) return null;

    const paper = papersStore.find((p) => p.id === question.paper_id);
    const similar = similaritiesStore
      .filter((s) => s.question1_id === id || s.question2_id === id)
      .map((s) => {
        const otherId = s.question1_id === id ? s.question2_id : s.question1_id;
        const otherQ = questionsStore.find((q) => q.id === otherId);
        return {
          other_question: otherQ,
          similarity_score: s.similarity_score,
          similarity_type: s.similarity_type,
          shared_topics: s.shared_topics,
        };
      })
      .filter((s) => s.other_question);

    return {
      ...question,
      paper,
      similar_questions: similar,
    };
  },

  // Topics
  getTopics(): Topic[] {
    return topicsStore;
  },

  // Summary
  getSummary(): any {
    const papers = this.getPapers();
    const questions = questionsStore;
    const totalMarks = questions.reduce((sum, q) => sum + (q.marks || 0), 0);
    const repetitionsCount = similaritiesStore.filter((s) => s.similarity_score >= 0.75).length;

    return {
      papers_analyzed: papers.length,
      total_papers: papers.length,
      total_questions: questions.length,
      total_marks: totalMarks,
      topics_identified: topicsStore.length,
      total_topics: topicsStore.length,
      repeated_questions: repetitionsCount,
      repeated_questions_count: repetitionsCount,
      exact_matches: similaritiesStore.filter((s) => s.similarity_type === "exact_duplicate").length,
      reworded_matches: similaritiesStore.filter((s) => s.similarity_type === "reworded_variant").length,
    };
  },

  // Units (1 to 6)
  getUnitDistribution(): any[] {
    const unitNames: Record<number, string> = {
      1: "Set Theory and Logic",
      2: "Relations and Functions",
      3: "Counting Principles",
      4: "Modular Arithmetic",
      5: "Graph Theory",
      6: "Trees",
    };

    const totalQuestions = questionsStore.length || 1;
    return [1, 2, 3, 4, 5, 6].map((unitNum) => {
      const uQs = questionsStore.filter((q) => q.unit === unitNum);
      const uMarks = uQs.reduce((sum, q) => sum + q.marks, 0);
      return {
        unit: unitNum,
        name: `Unit ${unitNum}: ${unitNames[unitNum]}`,
        short_name: `Unit ${unitNum}`,
        question_count: uQs.length,
        marks: uMarks,
        percentage: Math.round((uQs.length / totalQuestions) * 100),
      };
    });
  },

  // Trends (2022 to 2026)
  getTrends(): any {
    const years = [2022, 2023, 2024, 2025, 2026];
    const topTopicNames = [
      "Sets",
      "Relations",
      "Functions",
      "Permutations and Combinations",
      "Pigeonhole Principle",
      "Euclid's GCD Algorithm",
      "Euler's Phi Function",
      "Dijkstra Shortest Path",
      "Binary Search Tree (BST)",
      "Huffman Coding",
    ];

    const series = topTopicNames.map((topicName) => {
      const data = years.map((yr) => {
        const count = questionsStore.filter(
          (q) => q.paper_year === yr && (q.primary_topic === topicName || (q.topics && q.topics.includes(topicName)))
        ).length;
        return { year: yr, count };
      });
      return { topic: topicName, data };
    });

    return { years, series };
  },

  // Repetitions
  getRepetitions(): any {
    const formatted = similaritiesStore.slice(0, 50).map((s) => {
      const q1 = questionsStore.find((q) => q.id === s.question1_id);
      const q2 = questionsStore.find((q) => q.id === s.question2_id);
      return {
        id: s.id,
        q1: q1 || { id: s.question1_id, question_text: "Question 1", paper_year: 2022 },
        q2: q2 || { id: s.question2_id, question_text: "Question 2", paper_year: 2024 },
        similarity_score: s.similarity_score,
        similarity_type: s.similarity_type,
        shared_topics: s.shared_topics ? s.shared_topics.split(",") : [],
      };
    });

    return {
      total_pairs: similaritiesStore.length,
      pairs: formatted,
      high_similarity: formatted.filter((p) => p.similarity_score >= 0.8),
    };
  },
};
