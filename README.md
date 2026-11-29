# Question Paper Analysis System Using Discrete Mathematical Concepts
**Discrete Mathematics College Course Project (Units I, II, and III)**

---

## 🎓 Project Overview
A production-quality academic curriculum intelligence and question paper analytics web application designed for a Discrete Mathematics Course Project. Rather than functioning as a black-box generic AI/NLP tool, this system implements core Discrete Mathematics concepts with transparent mathematical derivations, interactive matrix manipulations, and formal syllabus partition models.

### Key Discrete Mathematics Syllabi Implemented:
* **UNIT 1 — Set Theory & Logic**
  * Universal Question Set $Q$, Course Unit Partitions $U_1, U_2, U_3$ ($Q = U_1 \cup U_2 \cup U_3$, $U_i \cap U_j = \emptyset$)
  * Set Operations ($A \cup B$, $A \cap B$, $A - B$, $B - A$, $A \bigtriangleup B$)
  * Cardinality ($|S|$) and comparisons
  * Principle of Inclusion and Exclusion (PIE) for two and three finite sets with actual intersection element inspections
  * Power Set $P(S)$ explorer with cardinality identity $|P(S)| = 2^{|S|}$
  * Propositional Logic, Truth Tables, Logical Equivalences, and Mathematical Induction
* **UNIT 2 — Relations and Functions**
  * Binary Relations $R \subseteq Q \times T$ (Domain, Codomain, Range, and Relation Density)
  * Interactive Zero-One Connection Matrix $M_R$ where $M_R[i,j] = 1$ iff $(q_i, t_j) \in R$
  * Boolean Matrix operations (Join $M_A \vee M_B$, Meet $M_A \wedge M_B$, Boolean Product $M_A \odot M_B$)
  * Warshall's Algorithm for Transitive Closures step-by-step ($W_0, W_1, \dots, W_n$)
  * Primary Function Mapping $f : Q \to T$ with Injective (One-to-One), Surjective (Onto), and Bijective tests
  * Dirichlet's Pigeonhole Principle ($\lceil n / m \rceil$) comparing theoretical lower bounds against observed maximum frequencies
* **UNIT 3 — Counting & Combinatorics**
  * Basics of Counting: The Sum Rule ($|A \cup B| = |A| + |B|$) and Product Rule ($|A \times B|$)
  * Permutations $P(n, r) = \frac{n!}{(n-r)!}$, with repetition $n^r$, indistinguishable objects $\frac{n!}{r_1! \dots r_k!}$, circular permutations $(n-1)!$
  * Combinations $C(n, r) = \frac{n!}{r!(n-r)!}$, with repetition $C(n+r-1, r)$, and symmetry identity $C(n, r) = C(n, n-r)$
  * Question-Paper Selection Simulator: $C(n_1, x) \times C(n_2, y) \times C(n_3, z)$ for generating possible examination blueprints

---

## 🛠️ Technology Stack
* **Frontend**: Next.js (App Router), TypeScript, Tailwind CSS, Recharts, Lucide Icons
* **Backend**: Python, FastAPI, Uvicorn
* **Database**: SQLite, SQLAlchemy ORM
* **Data Processing**: NumPy, Pandas, Scikit-Learn (supporting TF-IDF cosine similarity)
* **PDF Extraction**: PyMuPDF (`pymupdf`)

---

## 🚀 How to Run the Application

### 1. Start the FastAPI Backend
```bash
cd backend
python -m uvicorn main:app --host 127.0.0.1 --port 8000 --reload
```
* Backend API will be available at: `http://127.0.0.1:8000`
* Interactive Swagger Docs at: `http://127.0.0.1:8000/docs`

### 2. Start the Next.js Frontend
```bash
cd frontend
npm run start # or npm run dev
```
* Web Dashboard will be available at: `http://localhost:3000`

---

## 📂 Project Architecture

```
d:/DM cp/
├── backend/
│   ├── main.py                     # FastAPI endpoints and route handlers
│   ├── database.py                 # SQLite engine & SQLAlchemy Session
│   ├── models.py                   # ORM models (Paper, Question, Topic, etc.)
│   ├── schemas.py                  # Pydantic schemas
│   ├── classifier.py               # Deterministic keyword & syllabus classifier
│   ├── extractor.py                # PyMuPDF question segmentation parser
│   ├── similarity.py               # Supporting TF-IDF cosine similarity engine
│   ├── seed_data.py                # 5 papers (2022-2026), 125 realistic questions
│   ├── report_generator.py         # Academic Course Project HTML/PDF generator
│   └── dm_engine/                  # Pure mathematical engine
│       ├── sets.py                 # Set operations & Power sets
│       ├── cardinality.py          # Cardinality calculations
│       ├── inclusion_exclusion.py  # 2-set & 3-set PIE with derivations
│       ├── relations.py            # R ⊆ Q × T, domain, codomain, range
│       ├── relation_matrix.py      # Zero-one matrix & Warshall's algorithm
│       ├── functions.py            # f : Q → T, injectivity/surjectivity tests
│       ├── pigeonhole.py           # Dirichlet's Box Principle ⌈n / m⌉
│       ├── counting.py             # Sum & Product rules, exam simulator
│       ├── permutations.py         # P(n, r), repetition, circular
│       ├── combinations.py         # C(n, r), repetition, symmetry
│       ├── repetition.py           # Exact text normalization & similarity
│       └── trends.py               # Historical distributions & heatmaps
│
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── page.tsx            # Landing page with hero & concept cards
    │   │   ├── dashboard/          # Analytics dashboard (Units, Topics, Trends)
    │   │   ├── upload/             # Drag-and-drop PDF upload & progress stepper
    │   │   ├── questions/          # Question Explorer with multi-tag filtering
    │   │   │   └── [id]/           # Question Details, set memberships, and editor
    │   │   ├── dm-analysis/        # Set theory, Venn visualizer, PIE, Power set
    │   │   ├── relations/          # Zero-one matrix M_R, Warshall, Function mapping
    │   │   ├── counting/           # Counting, Permutations, Combinations simulator
    │   │   ├── trends/             # Year trends & Year × Topic heatmap
    │   │   ├── repetitions/        # Exact repetitions & TF-IDF similarity
    │   │   ├── reports/            # Academic printable project report
    │   │   └── settings/           # System configuration & one-click demo re-seed
    │   ├── components/
    │   │   ├── Sidebar.tsx         # Responsive academic navigation sidebar
    │   │   ├── TopNavbar.tsx       # System status & quick seed button
    │   │   ├── VennDiagram.tsx     # Interactive SVG Venn diagram visualizer
    │   │   ├── FormulaCard.tsx     # Input, Concept, Formula, Calculation, Result
    │   │   ├── MetricCard.tsx      # Academic analytical metric card
    │   │   └── WhyThisResult.tsx   # Expandable viva explanation accordions
    │   └── lib/
    │       └── api.ts              # Typed FastAPI client
    ├── package.json
    └── tailwind.config.ts
```

---

## 🎯 Viva Demonstration Highlights
1. **One-Click Demo Loading**: Click `"Load Demo Dataset"` in the top navigation to instantly populate 5 years of examination papers (2022 to 2026) with 125 internally consistent questions.
2. **Viva Defense Boxes**: Every page includes collapsible `"Why this result?"` sections with textbook citations and formal mathematical justifications.
3. **Mathematical Transparency**: Calculations provide the 6-step breakdown: Concept, Input, Formula, Calculation, Result, and Interpretation.
