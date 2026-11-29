/**
 * API client to interact with FastAPI backend
 * Defaults to http://127.0.0.1:8000
 */

const getBaseUrl = () => {
  if (typeof window !== "undefined") {
    return "";
  }
  return process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
};

export async function fetchFromApi(endpoint: string, options: RequestInit = {}) {
  try {
    const baseUrl = getBaseUrl();
    const res = await fetch(`${baseUrl}${endpoint}`, {
      ...options,
      headers: {
        "Accept": "application/json",
        ...(options.headers || {})
      }
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || `API error: ${res.status}`);
    }
    return await res.json();
  } catch (error: any) {
    console.warn(`API call failed for ${endpoint}:`, error.message);
    throw error;
  }
}

export const api = {
  // Papers
  getPapers: () => fetchFromApi("/api/papers"),
  getPaper: (id: string) => fetchFromApi(`/api/papers/${id}`),
  uploadPaper: async (formData: FormData) => {
    const res = await fetch(`${getBaseUrl()}/api/papers/upload`, {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({ detail: res.statusText }));
      throw new Error(err.detail || "Upload failed");
    }
    return await res.json();
  },

  // Questions
  getQuestions: (params?: Record<string, any>) => {
    const query = new URLSearchParams();
    if (params) {
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null && val !== "") {
          query.append(key, String(val));
        }
      });
    }
    const qStr = query.toString();
    return fetchFromApi(`/api/questions${qStr ? `?${qStr}` : ""}`);
  },
  getQuestion: (id: string) => fetchFromApi(`/api/questions/${id}`),
  updateQuestion: (id: string, data: any) =>
    fetchFromApi(`/api/questions/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  // Analysis
  getSummary: () => fetchFromApi("/api/analysis/summary"),
  getUnits: () => fetchFromApi("/api/analysis/units"),
  getTopics: () => fetchFromApi("/api/analysis/topics"),
  getSets: (topicA: string, topicB: string) =>
    fetchFromApi(`/api/analysis/sets?topic_a=${encodeURIComponent(topicA)}&topic_b=${encodeURIComponent(topicB)}`),
  getPie: (topicA: string, topicB: string, topicC?: string) => {
    let url = `/api/analysis/inclusion-exclusion?topic_a=${encodeURIComponent(topicA)}&topic_b=${encodeURIComponent(topicB)}`;
    if (topicC) url += `&topic_c=${encodeURIComponent(topicC)}`;
    return fetchFromApi(url);
  },
  getRelations: () => fetchFromApi("/api/analysis/relations"),
  getRelationMatrix: (unit?: number, limit = 25) =>
    fetchFromApi(`/api/analysis/relation-matrix?limit_questions=${limit}${unit ? `&unit=${unit}` : ""}`),
  getWarshallDemo: () => fetchFromApi("/api/analysis/warshall-demo"),
  getFunctions: () => fetchFromApi("/api/analysis/functions"),
  getPigeonhole: () => fetchFromApi("/api/analysis/pigeonhole"),
  getCounting: () => fetchFromApi("/api/analysis/counting"),
  calcPermutations: (data: { n: number; r: number; repetition?: boolean; circular?: boolean }) =>
    fetchFromApi("/api/counting/permutations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  calcCombinations: (data: { n: number; r: number; repetition?: boolean }) =>
    fetchFromApi("/api/counting/combinations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  runSelectionSimulator: (data: any) =>
    fetchFromApi("/api/counting/selection-simulator", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  getRepetitions: () => fetchFromApi("/api/analysis/repetitions"),
  getTrends: () => fetchFromApi("/api/analysis/trends"),
  getReportData: () => fetchFromApi("/api/reports/data"),

  // Unit 4: Modular Arithmetic
  getModularArithmetic: () => fetchFromApi("/api/analysis/modular-arithmetic"),
  calcGCD: (data: { a: number; b: number }) =>
    fetchFromApi("/api/modular/gcd", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  calcModInverse: (data: { a: number; m: number }) =>
    fetchFromApi("/api/modular/inverse", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  calcEulerPhi: (data: { n: number }) =>
    fetchFromApi("/api/modular/phi", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  calcFermat: (data: { a: number; p: number }) =>
    fetchFromApi("/api/modular/fermat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  calcCRT: (data: { remainders: number[]; moduli: number[] }) =>
    fetchFromApi("/api/modular/crt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  // Unit 5: Graph Theory
  getGraphTheory: () => fetchFromApi("/api/analysis/graphs"),
  runDijkstra: (data: { start_node: string; vertices?: string[]; edges?: any[] }) =>
    fetchFromApi("/api/graphs/dijkstra", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),

  // Unit 6: Trees
  getTrees: () => fetchFromApi("/api/analysis/trees"),
  runBST: (data: { values: number[] }) =>
    fetchFromApi("/api/trees/bst", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  runHuffman: (data: { frequencies: Record<string, number> }) =>
    fetchFromApi("/api/trees/huffman", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }),
  runMST: () => fetchFromApi("/api/trees/mst", { method: "POST" }),

  // Seed
  seedDemo: () =>
    fetchFromApi("/api/seed-demo", {
      method: "POST",
    }),
};
