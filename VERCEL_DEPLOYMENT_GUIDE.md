# Deploying Question Paper Analysis System to Vercel (Live HTTPS Link)

This guide walks you through deploying your **Discrete Mathematics Course Project** frontend to **Vercel** with a live `https://...vercel.app` URL to share with friends, teammates, and evaluators.

---

## Architecture Overview

- **Frontend (Next.js 16 App Router):** Deploys to Vercel's global Edge CDN with live HTTPS.
- **Backend (FastAPI + SQLite):** Runs either locally via port forwarding or hosted on Render/Railway.

---

## Step-by-Step Vercel Deployment (2 Minutes)

### Step 1: Push Code to GitHub

Open a terminal in `d:\DM cp` and run:

```bash
git init
git add .
git commit -m "Complete Discrete Mathematics Analysis System (Units 1 to 6)"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/<YOUR_REPO_NAME>.git
git push -u origin main
```

*(If you haven't created the repository on GitHub yet, go to [github.com/new](https://github.com/new), create a public or private repository named `discrete-math-question-analysis`, and copy its URL).*

---

### Step 2: Import into Vercel

1. Go to [vercel.com](https://vercel.com) and log in with your GitHub account.
2. Click **"Add New..."** → **"Project"**.
3. Select your repository `discrete-math-question-analysis` and click **"Import"**.
4. In the configuration screen:
   - **Framework Preset:** `Next.js` (automatically detected)
   - **Root Directory:** Click "Edit" and choose `frontend`
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
5. Click **"Deploy"**.

Within 45 seconds, Vercel will build all 17 routes and assign your live HTTPS domain:
`https://<your-project-name>.vercel.app`

---

## Instant Zero-Setup Live HTTPS Sharing (Right Now!)

If you want to share a live HTTPS link with friends **immediately** without waiting for GitHub/Vercel setup:

1. Double-click `start_project.bat` on your laptop.
2. Open PowerShell or Command Prompt and run:

```powershell
ssh -R 80:localhost:3000 nokey@localhost.run
```
*OR:*
```powershell
ssh -R 80:localhost:3000 a.pinggy.io
```

3. The terminal will output an immediate live HTTPS URL:
   `https://xxxx.lhr.life` or `https://xxxx.a.pinggy.link`
4. Send that URL to your friends or teacher — they can open it instantly from any phone, laptop, or internet connection!

---

## Syllabus Coverage on Live Website (Units 1 to 6)

| Unit | Title | Key Interactive Tools |
| :--- | :--- | :--- |
| **Unit 1** | Set Theory & Logic | Universal question sets, Venn Diagram, PIE (|A ∪ B|), Power Sets |
| **Unit 2** | Relations & Functions | Binary Relation Matrix $M_R$, Warshall Transitive Closure, Pigeonhole Principle |
| **Unit 3** | Counting Principles | Sum & Product Rules, Combinations $C(n,r)$, Exam Paper Generation Simulator |
| **Unit 4** | Modular Arithmetic | Euclid's GCD Division Stepper, Extended Euclid Bézout Identity, Fermat's Little Theorem, CRT Solver |
| **Unit 5** | Graph Theory | Graph Adjacency Matrix, Handshaking Lemma ($\sum \deg(v) = 2\|E\|$), Dijkstra Shortest Path, Planar Graphs |
| **Unit 6** | Trees & Networks | Binary Search Tree (BST) In-order Traversals, Huffman Prefix Coding, Kruskal/Prim MST, Max-Flow Min-Cut |

---

## Viva Voce PDF Report

The comprehensive viva guide is ready at:
`d:\DM cp\Discrete_Mathematics_Course_Project_Viva_Report.pdf`
*(Contains end-to-end workflow, teacher presentation pitch, and anticipated viva Q&A for all 6 units).*
