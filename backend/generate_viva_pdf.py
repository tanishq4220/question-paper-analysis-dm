"""
Generates the comprehensive Academic Viva Guide & Course Project PDF Report
Units 1 to 6 Complete Syllabus Coverage
File: d:/DM cp/Discrete_Mathematics_Course_Project_Viva_Report.pdf
"""
import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle

def build_pdf(filename="d:/DM cp/Discrete_Mathematics_Course_Project_Viva_Report.pdf"):
    doc = SimpleDocTemplate(
        filename,
        pagesize=letter,
        leftMargin=36,
        rightMargin=36,
        topMargin=36,
        bottomMargin=36
    )

    styles = getSampleStyleSheet()
    
    # Custom styles
    title_style = ParagraphStyle(
        'DocTitle',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=18,
        leading=22,
        textColor=colors.HexColor("#0f172a"),
        alignment=1, # Center
        spaceAfter=5
    )

    subtitle_style = ParagraphStyle(
        'DocSubtitle',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=10,
        leading=14,
        textColor=colors.HexColor("#475569"),
        alignment=1,
        spaceAfter=10
    )

    h1_style = ParagraphStyle(
        'Heading1_Custom',
        parent=styles['Heading1'],
        fontName='Helvetica-Bold',
        fontSize=13,
        leading=17,
        textColor=colors.HexColor("#1e3a8a"),
        spaceBefore=10,
        spaceAfter=6,
        keepWithNext=True
    )

    h2_style = ParagraphStyle(
        'Heading2_Custom',
        parent=styles['Heading2'],
        fontName='Helvetica-Bold',
        fontSize=10.5,
        leading=14,
        textColor=colors.HexColor("#0f172a"),
        spaceBefore=7,
        spaceAfter=3,
        keepWithNext=True
    )

    body_style = ParagraphStyle(
        'Body_Custom',
        parent=styles['Normal'],
        fontName='Helvetica',
        fontSize=9,
        leading=12.5,
        textColor=colors.HexColor("#334155"),
        spaceAfter=5
    )

    speech_style = ParagraphStyle(
        'SpeechStyle',
        parent=styles['Normal'],
        fontName='Helvetica-Oblique',
        fontSize=8.5,
        leading=12,
        textColor=colors.HexColor("#065f46")
    )

    elements = []

    # ==========================================
    # COVER / HEADER
    # ==========================================
    elements.append(Paragraph("DISCRETE MATHEMATICS COURSE PROJECT — COMPLETE UNITS 1 TO 6", subtitle_style))
    elements.append(Paragraph("Question Paper Analysis System Using Discrete Mathematical Concepts", title_style))
    elements.append(Paragraph("Comprehensive Project Architecture, Mathematical Formulations &amp; Viva Voce Defense Guide", subtitle_style))
    elements.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor("#1e3a8a"), spaceAfter=10))

    # Summary Metadata Table
    summary_data = [
        [
            Paragraph("<b>Subject:</b> Discrete Mathematics (MDM)", body_style),
            Paragraph("<b>Dataset:</b> 5 Papers (2022-2026 Archive)", body_style)
        ],
        [
            Paragraph("<b>Total Questions:</b> 150 Partitioned Items", body_style),
            Paragraph("<b>Total Marks:</b> 980 Evaluated Marks", body_style)
        ],
        [
            Paragraph("<b>Syllabus Scope:</b> Units 1, 2, 3, 4, 5, and 6", body_style),
            Paragraph("<b>Tech Stack:</b> Next.js, FastAPI, SQLite, PyMuPDF", body_style)
        ]
    ]
    meta_table = Table(summary_data, colWidths=[270, 270])
    meta_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,-1), colors.HexColor("#f8fafc")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0,0), (-1,-1), 4),
        ('BOTTOMPADDING', (0,0), (-1,-1), 4),
    ]))
    elements.append(meta_table)
    elements.append(Spacer(1, 10))

    # ==========================================
    # PART 1: THE BASIC WORKFLOW OF THE PROJECT
    # ==========================================
    elements.append(Paragraph("PART 1: The End-to-End Mathematical Workflow", h1_style))
    elements.append(Paragraph(
        "This project converts university examination papers into structured discrete mathematical objects. "
        "The processing chain spans across all 6 core units of the course syllabus:",
        body_style
    ))

    workflow_stages = [
        ("STAGE 1: Ingestion & Segmentation", "Raw question paper PDF/TXT files are ingested. PyMuPDF extracts text streams, and regex segmentation isolates individual questions into elements q in Q with question numbers, marks, and text."),
        ("STAGE 2: Set Theory Formalization (Unit 1)", "The question bank forms Universal Set Q. Questions partition into pairwise disjoint sets: Q = U1 U U2 U U3 U U4 U U5 U U6. Topic sets (S_sets, S_logic, etc.) and Principle of Inclusion-Exclusion (PIE) are computed."),
        ("STAGE 3: Binary Relations & Zero-One Matrix (Unit 2)", "Question-topic associations are modeled as a binary relation R subset Q x T. Represented as a Zero-One Matrix M_R where M_R[i, j] = 1 iff (qi, tj) in R, with Warshall's transitive closure algorithm."),
        ("STAGE 4: Functions & Pigeonhole Principle (Unit 2)", "Primary topic mapping f : Q -> T is evaluated for Injective, Surjective, and Bijective properties. Dirichlet's Pigeonhole Principle guarantees that at least one topic has at least ceil(|Q| / |T|) questions."),
        ("STAGE 5: Combinatorial Counting (Unit 3)", "Independent unit selection uses the Product Rule and Combinations C(n, r) to compute the total valid examination blueprints: Total = Product of C(ni, ri) across syllabus units."),
        ("STAGE 6: Modular Arithmetic & Number Theory (Unit 4)", "Implements Division Algorithm (a = qd + r), Euclid's GCD steps, Extended Euclid (Bezout's coefficients ax + by = gcd), modular inverses (a^-1 mod m), Euler's Totient phi(n), Fermat's Little Theorem, and Chinese Remainder Theorem."),
        ("STAGE 7: Graph Theory Analytics (Unit 5)", "Adjacency matrix representation of topic relations, Handshaking Lemma verification (Sum deg(v) = 2|E|), Eulerian circuits/paths, Dijkstra shortest path algorithm, Planar graph Euler formula (V - E + F = 2), and Graph Colouring."),
        ("STAGE 8: Trees & Flow Networks (Unit 6)", "Tree properties (|E| = |V| - 1), Binary Search Tree (BST) traversals (In-order, Pre-order, Post-order), Huffman prefix coding for optimal compression, Minimum Spanning Trees (Kruskal & Prim), and Max-Flow Min-Cut theorem.")
    ]

    wf_table_data = []
    for title, desc in workflow_stages:
        wf_table_data.append([
            Paragraph(f"<b>{title}</b>", body_style),
            Paragraph(desc, body_style)
        ])

    wf_table = Table(wf_table_data, colWidths=[170, 370])
    wf_table.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (0,-1), colors.HexColor("#f1f5f9")),
        ('BOX', (0,0), (-1,-1), 1, colors.HexColor("#cbd5e1")),
        ('INNERGRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('TOPPADDING', (0,0), (-1,-1), 3),
        ('BOTTOMPADDING', (0,0), (-1,-1), 3),
    ]))
    elements.append(wf_table)
    elements.append(Spacer(1, 10))

    # ==========================================
    # PART 2: HOW TO EXPLAIN THIS TO MA'AM / PROFESSOR
    # ==========================================
    elements.append(Paragraph("PART 2: Step-by-Step Viva Presentation Script", h1_style))
    elements.append(Paragraph(
        "Here is the exact, confident script to use when presenting to your teacher / external examiner:",
        body_style
    ))

    # Step 1: Introduction
    elements.append(Paragraph("Step 1: The 30-Second Opening Pitch", h2_style))
    pitch_text = (
        '"Good morning, Ma\'am. My Discrete Mathematics Course Project is titled '
        '<b>Question Paper Analysis System Using Discrete Mathematical Concepts</b>. '
        'Unlike generic AI or machine learning projects that act like black boxes, '
        'this project directly implements the mathematical concepts from our course syllabus across Units 1 to 6: '
        'Set Theory, Binary Relations, Functions, Pigeonhole Principle, Combinatorics, '
        'Modular Arithmetic, Graph Theory, and Trees. Every calculation is backed by formal mathematical proofs."'
    )
    elements.append(Paragraph(pitch_text, speech_style))
    elements.append(Spacer(1, 4))

    # Step 2: Explaining Unit 1
    elements.append(Paragraph("Step 2: Explaining Unit 1 (Set Theory & Logic)", h2_style))
    unit1_speech = (
        '"In Unit 1, we treat our 150 examination questions as elements of a Universal Set Q. '
        'We partition Q into disjoint sets Q = U1 U U2 U U3 U U4 U U5 U U6. '
        'When questions touch multiple topics, we apply the <b>Principle of Inclusion and Exclusion (PIE)</b>: '
        '|A U B| = |A| + |B| - |A int B|. The system displays both the cardinalities and the actual question elements in the intersection."'
    )
    elements.append(Paragraph(unit1_speech, speech_style))
    elements.append(Spacer(1, 4))

    # Step 3: Explaining Unit 2
    elements.append(Paragraph("Step 3: Explaining Unit 2 (Relations, Functions & Pigeonhole)", h2_style))
    unit2_speech = (
        '"In Unit 2, we define question-topic associations as a <b>Binary Relation R subset Q x T</b> represented by an interactive '
        '<b>Zero-One Matrix M_R</b>, and apply Warshall\'s Algorithm for transitive closures. '
        'We analyze the primary topic mapping <b>f: Q -> T</b> (showing why it is not injective), '
        'and apply <b>Dirichlet\'s Pigeonhole Principle</b>: with 150 questions and 56 topics, at least one topic must have at least '
        'ceil(150 / 56) = 3 questions."'
    )
    elements.append(Paragraph(unit2_speech, speech_style))
    elements.append(Spacer(1, 4))

    # Step 4: Explaining Unit 3
    elements.append(Paragraph("Step 4: Explaining Unit 3 (Counting & Paper Generator Simulator)", h2_style))
    unit3_speech = (
        '"In Unit 3, we implement the Sum and Product Rules of counting alongside Combinations C(n, r) = n! / (r!(n-r)!). '
        'Our Question-Paper Selection Simulator calculates the combinatorial space of unique examination papers '
        'that can be generated when choosing specific questions from each unit."'
    )
    elements.append(Paragraph(unit3_speech, speech_style))
    elements.append(Spacer(1, 4))

    # Step 5: Explaining Unit 4
    elements.append(Paragraph("Step 5: Explaining Unit 4 (Modular Arithmetic, Euclid, FLT & CRT)", h2_style))
    unit4_speech = (
        '"In Unit 4, we demonstrate number theory fundamentals: Euclid\'s Algorithm step-by-step division, '
        'Extended Euclid for Bezout coefficients ax + by = gcd(a, b), modular inverse calculation (a^-1 mod m), '
        'Euler\'s Totient function phi(n), Fermat\'s Little Theorem (a^(p-1) == 1 mod p), and solving systems of linear congruences using the Chinese Remainder Theorem."'
    )
    elements.append(Paragraph(unit4_speech, speech_style))
    elements.append(Spacer(1, 4))

    # Step 6: Explaining Unit 5
    elements.append(Paragraph("Step 6: Explaining Unit 5 (Graph Theory, Handshaking & Dijkstra)", h2_style))
    unit5_speech = (
        '"In Unit 5, we represent question-topic networks as graphs G = (V, E) with Adjacency Matrices. '
        'We formally verify the Handshaking Lemma (Sum deg(v) = 2|E|), verify Euler circuits and paths, '
        'step through Dijkstra\'s single-source shortest path algorithm with priority queue relaxation, '
        'verify Euler\'s planar formula V - E + F = 2, and test bipartite 2-colorability."'
    )
    elements.append(Paragraph(unit5_speech, speech_style))
    elements.append(Spacer(1, 4))

    # Step 7: Explaining Unit 6
    elements.append(Paragraph("Step 7: Explaining Unit 6 (Trees, BST, Huffman & Max-Flow Min-Cut)", h2_style))
    unit6_speech = (
        '"In Unit 6, we verify tree properties (|E| = |V| - 1), build Binary Search Trees with In-order, Pre-order, and Post-order traversals, '
        'generate optimal prefix-free codes using Huffman Coding with entropy calculations, '
        'compute Minimum Spanning Trees using Kruskal\'s Algorithm with Union-Find disjoint sets and Prim\'s algorithm, '
        'and verify the Max-Flow Min-Cut Theorem in transport networks."'
    )
    elements.append(Paragraph(unit6_speech, speech_style))
    elements.append(Spacer(1, 10))

    # ==========================================
    # PART 3: TOP VIVA QUESTIONS & ANSWERS (CHEAT SHEET)
    # ==========================================
    elements.append(PageBreak())
    elements.append(Paragraph("PART 3: Anticipated Viva Questions &amp; Model Answers (Units 1 to 6)", h1_style))
    elements.append(Paragraph(
        "Here are the top viva questions an examiner or professor may ask during evaluation, with concise mathematical answers:",
        body_style
    ))

    qa_list = [
        (
            "Q1: Why is this considered a Discrete Mathematics project instead of an AI or NLP project?",
            "Answer: Because the core analytics engine is built purely on syllabus discrete structures: sets, binary relations, zero-one matrices, functional mappings, Pigeonhole bounds, modular arithmetic, graph adjacency matrices, and tree algorithms. Cosine similarity is only used as a supporting text comparison metric; all classifications, partitions, and counting calculations are deterministic discrete mathematics."
        ),
        (
            "Q2: Why is the Question-Topic relation R subset Q x T a relation and not a function?",
            "Answer: A single question can address multiple topics simultaneously (for example, a question involving both 'Equivalence Relations' and 'Mathematical Induction'). Therefore, one question element in Q can map to multiple topic elements in T. By mathematical definition, a function requires each input to have exactly one output. Hence, question-topic associations form a relation R subset Q x T, while primary topic mapping forms a separate function f: Q -> T."
        ),
        (
            "Q3: Why is the function f : Q -> T not injective (one-to-one)?",
            "Answer: A function is injective if and only if f(x) = f(y) implies x = y. In our question bank, we have 150 questions and 56 topics. Multiple questions (e.g. Q1 and Q2) map to the same topic 'Sets'. Because f(Q1) = f(Q2) = 'Sets' but Q1 != Q2, the injective property is violated."
        ),
        (
            "Q4: What does the Pigeonhole Principle prove about the question paper archive?",
            "Answer: By Dirichlet's Box Theorem, distributing n objects into m boxes guarantees that at least one box contains at least ceil(n / m) objects. With n = 150 questions and m = 56 discrete topics, ceil(150 / 56) = 3. This mathematically guarantees that at least one topic has appeared at least 3 times. In our actual database, top topics appeared over 15 times, confirming the theoretical guarantee."
        ),
        (
            "Q5: How does the Extended Euclidean Algorithm find modular inverses in Unit 4?",
            "Answer: Extended Euclid solves the Bezout identity ax + by = gcd(a, b). When a and m are coprime, gcd(a, m) = 1, giving ax + my = 1. Taking modulo m on both sides eliminates my: ax == 1 (mod m). Therefore, x mod m is the unique modular multiplicative inverse a^-1 mod m."
        ),
        (
            "Q6: State and explain the Handshaking Lemma from Unit 5.",
            "Answer: In any undirected graph G = (V, E), the sum of degrees of all vertices equals twice the number of edges: Sum deg(v) = 2|E|. This is because each edge has two endpoints, contributing exactly 1 to the degree of each endpoint. An immediate corollary is that the number of vertices with odd degree is always even."
        ),
        (
            "Q7: How does Kruskal's Algorithm ensure no cycles are formed in Unit 6?",
            "Answer: Kruskal's algorithm uses the Disjoint Set (Union-Find) data structure. For each minimum weight edge (u, v), it calls Find(u) and Find(v). If Find(u) == Find(v), both vertices are already in the same connected component, so adding (u, v) would form a cycle and the edge is REJECTED. Otherwise, it calls Union(u, v) and the edge is ACCEPTED."
        ),
        (
            "Q8: Why is Huffman Coding considered an optimal prefix code in Unit 6?",
            "Answer: A prefix code is one where no codeword is a prefix of another codeword, allowing instantaneous decoding without delimiters. Huffman coding uses a greedy bottom-up binary tree build by continually merging the two least frequent nodes, which mathematically minimizes the weighted path length Sum (freq_i * length_i)."
        )
    ]

    for q, a in qa_list:
        elements.append(Paragraph(f"<b>{q}</b>", h2_style))
        elements.append(Paragraph(f"<i>{a}</i>", body_style))
        elements.append(Spacer(1, 3))

    # ==========================================
    # PART 4: SUMMARY TABLE OF DISCRETE CONCEPTS
    # ==========================================
    elements.append(Spacer(1, 6))
    elements.append(Paragraph("PART 4: Summary Table of Discrete Mathematics Concepts Implemented (Units 1 to 6)", h1_style))

    table_data = [
        [Paragraph("<b>Unit</b>", body_style), Paragraph("<b>Mathematical Concept</b>", body_style), Paragraph("<b>Formula / Notation</b>", body_style), Paragraph("<b>Application in System</b>", body_style)],
        [Paragraph("Unit 1", body_style), Paragraph("Set Theory &amp; Operations", body_style), Paragraph("A U B, A int B, A - B", body_style), Paragraph("Topic question sets and Venn diagrams", body_style)],
        [Paragraph("Unit 1", body_style), Paragraph("Inclusion-Exclusion (PIE)", body_style), Paragraph("|A U B| = |A| + |B| - |A int B|", body_style), Paragraph("Non-redundant cross-topic question counts", body_style)],
        [Paragraph("Unit 2", body_style), Paragraph("Binary Relations &amp; Matrix", body_style), Paragraph("R subset Q x T, M_R[i, j]", body_style), Paragraph("Zero-One Matrix and Warshall reachability", body_style)],
        [Paragraph("Unit 2", body_style), Paragraph("Function Mapping &amp; PHP", body_style), Paragraph("f: Q -> T, ceil(n/m)", body_style), Paragraph("Injective test &amp; topic collision bounds", body_style)],
        [Paragraph("Unit 3", body_style), Paragraph("Sum &amp; Product Rules", body_style), Paragraph("n1 + n2 and n1 x n2", body_style), Paragraph("Counting question choice configurations", body_style)],
        [Paragraph("Unit 3", body_style), Paragraph("Combinations &amp; Permutations", body_style), Paragraph("C(n, r) = n! / (r!(n-r)!)", body_style), Paragraph("Exam paper blueprint selection simulator", body_style)],
        [Paragraph("Unit 4", body_style), Paragraph("Division Algorithm &amp; Euclid", body_style), Paragraph("a = qd + r, gcd(a, b)", body_style), Paragraph("Step-by-step GCD and Bezout identity", body_style)],
        [Paragraph("Unit 4", body_style), Paragraph("Modular Inverse &amp; CRT", body_style), Paragraph("a^-1 mod m, x == ai (mod mi)", body_style), Paragraph("RSA inverse steps &amp; CRT congruence solver", body_style)],
        [Paragraph("Unit 5", body_style), Paragraph("Handshaking &amp; Planar Graphs", body_style), Paragraph("Sum deg(v) = 2|E|, V - E + F = 2", body_style), Paragraph("Graph representation &amp; face Euler verification", body_style)],
        [Paragraph("Unit 5", body_style), Paragraph("Dijkstra &amp; Graph Colouring", body_style), Paragraph("dist[v] = min(dist[u] + w), chi(G)", body_style), Paragraph("Shortest path stepper &amp; bipartite 2-colorability", body_style)],
        [Paragraph("Unit 6", body_style), Paragraph("Tree Characterization &amp; BST", body_style), Paragraph("|E| = |V| - 1, In/Pre/Post-order", body_style), Paragraph("Acyclic tree proofs &amp; sorted BST traversals", body_style)],
        [Paragraph("Unit 6", body_style), Paragraph("Huffman Coding &amp; MST", body_style), Paragraph("Prefix codes, Kruskal/Prim MST", body_style), Paragraph("Compression ratio &amp; minimal edge cost tree", body_style)],
        [Paragraph("Unit 6", body_style), Paragraph("Max-Flow Min-Cut Theorem", body_style), Paragraph("Max Flow = Min Cut Capacity", body_style), Paragraph("Transport network Ford-Fulkerson verification", body_style)]
    ]

    t = Table(table_data, colWidths=[45, 130, 150, 215])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), colors.HexColor("#1e3a8a")),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#cbd5e1")),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.white, colors.HexColor("#f8fafc")]),
        ('TOPPADDING', (0,0), (-1,-1), 2.5),
        ('BOTTOMPADDING', (0,0), (-1,-1), 2.5),
    ]))
    elements.append(t)

    doc.build(elements)
    print(f"PDF successfully generated at: {filename}")

if __name__ == "__main__":
    build_pdf()
