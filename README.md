# Question Paper Analysis System Using Discrete Mathematical Concepts

> **College Discrete Mathematics Course Project (Units 1 to 6 Complete)**  
> An academic analytics web application mapping past university examination papers to pure Discrete Mathematical structures.

[![Live on Vercel](https://img.shields.io/badge/Vercel-Live_Demo-black?style=flat&logo=vercel)](https://question-paper-analysis-dm.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=flat&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.115-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![Python](https://img.shields.io/badge/Python-3.15-3776AB?style=flat&logo=python)](https://python.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat&logo=tailwind-css)](https://tailwindcss.com/)

---

## 🌐 Official Live Links
- **Vercel Production App:** [https://question-paper-analysis-dm.vercel.app](https://question-paper-analysis-dm.vercel.app)
- **GitHub Repository:** [https://github.com/tanishq4220/question-paper-analysis-dm](https://github.com/tanishq4220/question-paper-analysis-dm)
- **Live Cloudflare Mirror:** [https://golden-nice-larger-visitors.trycloudflare.com](https://golden-nice-larger-visitors.trycloudflare.com)


---

## 📌 Architecture & Mathematics Pipeline

```
Papers (P) 
  ↳ Question Extraction (Q)
    ↳ Mathematical Sets (S ⊆ Q)
      ↳ Relations (R ⊆ Q × T) & Matrices (M_R)
        ↳ Topic Functions (f: Q → T) & Invertibility
          ↳ Counting Principles (Permutations, Combinations, Pigeonhole)
            ↳ Modular Arithmetic (GCD, Bézout, CRT, Euler's φ)
              ↳ Graph Models (Adjacency Matrix, Handshaking Lemma, Dijkstra)
                ↳ Trees (BST Traversal, Huffman Prefix Coding, Kruskal/Prim MST)
```

---

## 📚 Complete Syllabus Coverage (Units 1 to 6)

| Unit | Title | Core Discrete Math Formulations Implemented |
|---|---|---|
| **Unit 1** | **Set Theory & Logic** | Cardinality $|A|$, Operations $(A \cap B, A \cup B, A \setminus B)$, Principle of Inclusion-Exclusion, Truth Tables, Propositional Logic. |
| **Unit 2** | **Relations & Functions** | Relation Matrices $M_R$, Reflexivity/Symmetry/Transitivity, Equivalence Partitions $Q/\sim$, Topic Function $f: Q \to T$, Surjectivity/Bijectivity checks. |
| **Unit 3** | **Counting Principles** | Sum & Product Rules, Permutations $P(n, r)$, Combinations $C(n, r)$, Generalized Pigeonhole Principle $\lceil N/k \rceil$, Derangements $D_n$. |
| **Unit 4** | **Modular Arithmetic** | Division Algorithm ($a = qm + r$), Prime Factorization, Extended Euclid ($ax + by = \gcd(a,b)$), Modular Inverse ($a^{-1} \pmod m$), Euler's Totient $\phi(n)$, Fermat's Little Theorem, Chinese Remainder Theorem (CRT). |
| **Unit 5** | **Graph Theory** | Question Dependency Graph $G=(V, E)$, Adjacency Matrix $A(G)$, Handshaking Lemma ($\sum \deg(v) = 2\|E\|$), Connected Components, Dijkstra Shortest Path, Planarity & Bipartite 2-Coloring. |
| **Unit 6** | **Trees** | Tree Properties ($\|E\| = \|V\| - 1$), Binary Search Tree (BST) sorted traversals, Huffman Prefix Coding & Entropy, Kruskal/Prim Minimum Spanning Trees (MST), Max-Flow Min-Cut. |

---

## 🚀 One-Click Vercel Deployment

1. Go to [vercel.com/new](https://vercel.com/new).
2. Import this repository: `https://github.com/tanishq4220/question-paper-analysis-dm`.
3. Set **Root Directory** to `frontend`.
4. Click **Deploy**.

---

## 💻 Local Setup & Execution

### 1. Backend (FastAPI + SQLite)
```bash
cd backend
python -m pip install -r requirements.txt
python -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

### 2. Frontend (Next.js + Tailwind CSS)
```bash
cd frontend
npm install
npm run dev
```

Visit `http://localhost:3000` in your browser.

---

## 📄 Project Viva Report
The project includes a comprehensive Viva Voce Report with examiner Q&A:
- PDF generated at: `Discrete_Mathematics_Course_Project_Viva_Report.pdf`
