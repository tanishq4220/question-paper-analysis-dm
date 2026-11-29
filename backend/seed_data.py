"""
Comprehensive Realistic Demo Dataset for Discrete Mathematics (2022 - 2026)
Contains 5 Full Examination Papers and 150 Questions across Unit 1 to Unit 6:
- Unit 1: Set Theory and Logic
- Unit 2: Relations and Functions
- Unit 3: Counting Principles
- Unit 4: Modular Arithmetic
- Unit 5: Graph Theory
- Unit 6: Trees

Includes exact repetitions, reworded questions, and complete syllabus coverage.
"""
from typing import List, Dict, Any

SEED_PAPERS = [
    {
        "id": "paper-2022",
        "year": 2022,
        "semester": "Semester 3",
        "exam_type": "End Semester Examination",
        "subject": "Discrete Mathematics",
        "total_marks": 100,
        "file_name": "DM_EndSem_2022.pdf"
    },
    {
        "id": "paper-2023",
        "year": 2023,
        "semester": "Semester 3",
        "exam_type": "End Semester Examination",
        "subject": "Discrete Mathematics",
        "total_marks": 100,
        "file_name": "DM_EndSem_2023.pdf"
    },
    {
        "id": "paper-2024",
        "year": 2024,
        "semester": "Semester 3",
        "exam_type": "End Semester Examination",
        "subject": "Discrete Mathematics",
        "total_marks": 100,
        "file_name": "DM_EndSem_2024.pdf"
    },
    {
        "id": "paper-2025",
        "year": 2025,
        "semester": "Semester 3",
        "exam_type": "End Semester Examination",
        "subject": "Discrete Mathematics",
        "total_marks": 100,
        "file_name": "DM_EndSem_2025.pdf"
    },
    {
        "id": "paper-2026",
        "year": 2026,
        "semester": "Semester 3",
        "exam_type": "End Semester Examination",
        "subject": "Discrete Mathematics",
        "total_marks": 100,
        "file_name": "DM_EndSem_2026.pdf"
    }
]

# 30 questions per paper (5 questions per unit for 6 units) = 150 questions total across 5 years
RAW_QUESTIONS_TEMPLATE = [
    # Unit 1: Sets, Operations, Cardinality, PIE, Induction, Logic
    (1, "Define a Set and explain Roster form, Set Builder notation, and Countable and Uncountable sets with examples.", 5, 1, "Sets", ["Sets", "Cardinality"], "Easy", "Theoretical"),
    (2, "Let A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. Find A ∪ B, A ∩ B, A − B, and the symmetric difference A △ B.", 5, 1, "Set Operations", ["Set Operations", "Sets"], "Easy", "Analytical"),
    (3, "Define the Power Set P(S) of a set S. If S = {a, b, c}, find P(S) and verify that |P(S)| = 2^|S|.", 5, 1, "Power Sets", ["Power Sets", "Cardinality"], "Medium", "Analytical"),
    (4, "State and prove the Principle of Inclusion and Exclusion for two finite sets A and B with Venn diagram representation.", 6, 1, "Inclusion-Exclusion", ["Inclusion-Exclusion", "Sets", "Cardinality"], "Medium", "Theoretical"),
    (5, "Using Mathematical Induction, prove that 1 + 2 + 3 + ... + n = n(n + 1) / 2 for every positive integer n.", 7, 1, "Mathematical Induction", ["Mathematical Induction", "Propositional Logic"], "Medium", "Analytical"),

    # Unit 2: Relations, Zero-One Matrix, Warshall, Equivalence, Poset, Hasse, Functions, Pigeonhole
    (6, "Explain the representation of a binary relation using a Zero-One Matrix and a Directed Graph (Digraph).", 6, 2, "Relation Representation", ["Relation Representation", "Relations"], "Medium", "Theoretical"),
    (7, "Explain equivalence relation with suitable example. Prove that congruence modulo m is an equivalence relation.", 8, 2, "Equivalence Relations", ["Equivalence Relations", "Relations"], "Medium", "Theoretical"),
    (8, "State Warshall's Algorithm. Use Warshall's algorithm to compute the transitive closure matrix W for a 4-vertex relation.", 8, 2, "Warshall Algorithm", ["Warshall Algorithm", "Closures", "Relation Representation"], "Hard", "Analytical"),
    (9, "Define a Partially Ordered Set (POSET). Draw the Hasse diagram for the divisibility relation on D(24) = {1, 2, 3, 4, 6, 8, 12, 24}.", 7, 2, "Hasse Diagrams", ["Hasse Diagrams", "Partial Ordering"], "Medium", "Analytical"),
    (10, "State the Pigeonhole Principle and Generalized Pigeonhole Principle. What is the minimum number of students required to ensure at least 6 receive the same grade in a 5-grade system?", 6, 2, "Pigeonhole Principle", ["Pigeonhole Principle", "Functions"], "Medium", "Analytical"),

    # Unit 3: Counting, Sum Rule, Product Rule, Permutations, Combinations, Binomial
    (11, "State the Sum Rule and Product Rule of counting. A company has 18 math majors and 325 computer science majors; find the number of ways to pick two representatives.", 5, 3, "Basic Counting", ["Basic Counting", "Sum Rule", "Product Rule"], "Easy", "Analytical"),
    (12, "Define Permutations. Find the number of permutations of the letters in the word 'PHILIPPINES' with indistinguishable objects.", 6, 3, "Permutations", ["Permutations", "Generalized Permutations"], "Medium", "Analytical"),
    (13, "Define Combinations. State and prove the identity C(n, r) = C(n, n - r). In how many ways can a committee of 5 students be chosen from a pool of 12 students?", 6, 3, "Combinations", ["Combinations", "Binomial Coefficients"], "Medium", "Analytical"),
    (14, "Explain combinations with repetition (stars and bars). In how many ways can 10 identical coins be distributed among 4 children?", 6, 3, "Generalized Combinations", ["Generalized Combinations", "Basic Counting"], "Hard", "Analytical"),
    (15, "In an examination paper containing 4 questions in Unit 1, 4 questions in Unit 2, and 4 questions in Unit 3, how many unique papers can be generated if a student must answer 2 from each unit?", 8, 3, "Combinations", ["Combinations", "Product Rule"], "Hard", "Analytical"),

    # Unit 4: Modular Arithmetic, Euclid, Fermat, CRT
    (16, "State the Division Algorithm. Explain the Fundamental Theorem of Arithmetic and express 360 as a product of prime powers.", 5, 4, "Division Algorithm", ["Division Algorithm", "Primes and Factorization"], "Easy", "Analytical"),
    (17, "Use Euclid's Algorithm to find gcd(252, 198). Express the gcd as a linear combination of 252 and 198 using Extended Euclid Algorithm.", 7, 4, "Euclid Algorithm", ["Euclid Algorithm", "Extended Euclid Algorithm"], "Medium", "Analytical"),
    (18, "Find the modular multiplicative inverse of 7 modulo 26 using the Extended Euclidean Algorithm, and solve 7x ≡ 3 (mod 26).", 7, 4, "Modular Inverse", ["Modular Inverse", "Congruences"], "Hard", "Analytical"),
    (19, "State Fermat's Little Theorem and Euler's Totient function. Calculate φ(75) and use FLT to find 3^200 mod 13.", 7, 4, "Fermat Little Theorem", ["Fermat Little Theorem", "Euler Phi Function"], "Medium", "Analytical"),
    (20, "State the Chinese Remainder Theorem. Solve the system of congruences: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7).", 8, 4, "Chinese Remainder Theorem", ["Chinese Remainder Theorem", "Congruences"], "Hard", "Analytical"),

    # Unit 5: Graph Theory, Handshaking, Paths/Cycles, Dijkstra, Planar, Colouring, Bipartite
    (21, "Define Adjacency Matrix and Incidence Matrix. State and prove the Handshaking Lemma for an undirected graph with m edges.", 6, 5, "Graph Representation", ["Graph Representation", "Degree and Handshaking"], "Medium", "Theoretical"),
    (22, "State necessary and sufficient conditions for an undirected graph to have an Euler Circuit and an Euler Path. Differentiate between Euler and Hamiltonian graphs.", 7, 5, "Euler and Hamiltonian", ["Euler and Hamiltonian", "Paths and Cycles"], "Medium", "Theoretical"),
    (23, "Execute Dijkstra's Algorithm to find the shortest path from vertex A to all other vertices in a given weighted connected graph.", 8, 5, "Dijkstra Algorithm", ["Dijkstra Algorithm", "Paths and Cycles"], "Hard", "Analytical"),
    (24, "State Euler's Formula for planar connected graphs (V - E + F = 2). Prove that for any simple planar graph with V ≥ 3, E ≤ 3V - 6.", 7, 5, "Planar Graphs", ["Planar Graphs", "Graph Representation"], "Medium", "Theoretical"),
    (25, "Define Graph Colouring and Chromatic Number. Prove that a graph is bipartite if and only if it contains no cycles of odd length.", 7, 5, "Graph Colouring", ["Graph Colouring", "Bipartite Graphs"], "Medium", "Theoretical"),

    # Unit 6: Trees, BST, Huffman Coding, Kruskal, Prim, Max Flow Min Cut
    (26, "Define a Tree. Prove that an undirected graph with n vertices is a tree if and only if it is connected and has n - 1 edges.", 6, 6, "Tree Properties", ["Tree Properties"], "Medium", "Theoretical"),
    (27, "Construct a Binary Search Tree (BST) for the sequence [50, 30, 70, 20, 40, 60, 80] and write down In-order, Pre-order, and Post-order traversals.", 7, 6, "Binary Search Tree", ["Binary Search Tree", "Tree Traversals"], "Medium", "Analytical"),
    (28, "Explain prefix codes and Huffman Coding. Given character frequencies {A: 45, B: 13, C: 12, D: 16, E: 9, F: 5}, construct the optimal Huffman tree and codes.", 8, 6, "Huffman Coding", ["Huffman Coding", "Decision Trees"], "Hard", "Analytical"),
    (29, "Explain Kruskal's Algorithm using disjoint sets (Union-Find) to find the Minimum Spanning Tree (MST) of a weighted graph.", 8, 6, "Minimum Spanning Tree", ["Minimum Spanning Tree", "Spanning Trees"], "Hard", "Analytical"),
    (30, "State and explain the Max-Flow Min-Cut Theorem for transport networks with an example showing source cut capacity and maximum flow.", 8, 6, "Max Flow Min Cut", ["Max Flow Min Cut"], "Hard", "Theoretical")
]

# Variations across years showing exact repetitions and recurring topics
YEAR_VARIATIONS = {
    2022: {},
    2023: {
        1: "Define a Set and explain Roster form, Set Builder notation, and Countable and Uncountable sets with examples.", # EXACT
        7: "Explain equivalence relation with suitable example. Prove that congruence modulo m is an equivalence relation.", # EXACT
        10: "State the Pigeonhole Principle. What is the minimum number of students needed to guarantee at least 6 receive the same grade in a 5-grade system?", # SIMILAR
        17: "Use Euclid's Algorithm to find gcd(252, 198). Express the gcd as a linear combination of 252 and 198 using Extended Euclid Algorithm.", # EXACT
        21: "Define Adjacency Matrix and Incidence Matrix. State and prove the Handshaking Lemma for an undirected graph with m edges.", # EXACT
        29: "Explain Kruskal's Algorithm using disjoint sets (Union-Find) to find the Minimum Spanning Tree (MST) of a weighted graph.", # EXACT
    },
    2024: {
        4: "State and explain the Principle of Inclusion and Exclusion for two finite sets A and B with Venn diagram representation.", # EXACT
        5: "Using Mathematical Induction, prove that 1 + 2 + 3 + ... + n = n(n + 1) / 2 for every positive integer n.", # EXACT
        7: "Explain equivalence relation with suitable example. Prove that congruence modulo m is an equivalence relation.", # EXACT
        8: "State Warshall's Algorithm. Use Warshall's algorithm to compute the transitive closure matrix W for a 4-vertex relation.", # EXACT
        18: "Find the modular multiplicative inverse of 7 modulo 26 using the Extended Euclidean Algorithm, and solve 7x ≡ 3 (mod 26).", # EXACT
        23: "Execute Dijkstra's Algorithm to find the shortest path from vertex A to all other vertices in a given weighted connected graph.", # EXACT
        28: "Explain prefix codes and Huffman Coding. Given character frequencies {A: 45, B: 13, C: 12, D: 16, E: 9, F: 5}, construct the optimal Huffman tree and codes.", # EXACT
    },
    2025: {
        1: "Define a Set and explain Roster form, Set Builder notation, and Countable and Uncountable sets with examples.", # EXACT
        7: "Explain equivalence relation with suitable example.", # EXACT
        10: "State the Pigeonhole Principle and Generalized Pigeonhole Principle. What is the minimum number of students required to ensure at least 6 receive the same grade in a 5-grade system?", # EXACT
        12: "Find the number of distinct permutations of the letters in the word 'MATHEMATICS'.", # SIMILAR
        19: "State Fermat's Little Theorem and Euler's Totient function. Calculate φ(75) and use FLT to find 3^200 mod 13.", # EXACT
        24: "State Euler's Formula for planar connected graphs (V - E + F = 2). Prove that for any simple planar graph with V ≥ 3, E ≤ 3V - 6.", # EXACT
        30: "State and explain the Max-Flow Min-Cut Theorem for transport networks with an example showing source cut capacity and maximum flow.", # EXACT
    },
    2026: {
        2: "Let A = {1, 2, 3, 4} and B = {3, 4, 5, 6}. Find A ∪ B, A ∩ B, A − B, and the symmetric difference A △ B.", # EXACT
        5: "Using Mathematical Induction, prove that 1 + 2 + 3 + ... + n = n(n + 1) / 2 for all n ≥ 1.", # EXACT
        7: "Explain equivalence relation with suitable example. Prove that congruence modulo 5 is an equivalence relation.", # SIMILAR
        17: "Use Euclid's Algorithm to find gcd(252, 198). Express the gcd as a linear combination of 252 and 198 using Extended Euclid Algorithm.", # EXACT
        20: "State the Chinese Remainder Theorem. Solve the system of congruences: x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7).", # EXACT
        26: "Define a Tree. Prove that an undirected graph with n vertices is a tree if and only if it is connected and has n - 1 edges.", # EXACT
        29: "Explain Kruskal's Algorithm using disjoint sets (Union-Find) to find the Minimum Spanning Tree (MST) of a weighted graph.", # EXACT
    }
}

def generate_seed_dataset():
    """Generates all papers, topics, and 150 questions with associations across Units 1 to 6."""
    from classifier import TOPIC_CATALOG

    # Generate Topics
    topics_list = []
    topic_id_map = {}
    for idx, (t_name, info) in enumerate(TOPIC_CATALOG.items()):
        topics_list.append({
            "id": idx + 1,
            "topic_name": t_name,
            "unit": info["unit"]
        })
        topic_id_map[t_name] = idx + 1

    questions_list = []
    question_topic_links = []

    for paper in SEED_PAPERS:
        yr = paper["year"]
        paper_id = paper["id"]

        for q_tpl in RAW_QUESTIONS_TEMPLATE:
            q_num_int, default_text, marks, unit, primary_topic, subtopics, diff, q_type = q_tpl
            
            # Check year override
            q_text = default_text
            if yr in YEAR_VARIATIONS and q_num_int in YEAR_VARIATIONS[yr]:
                q_text = YEAR_VARIATIONS[yr][q_num_int]

            q_id = f"Q-{yr}-{q_num_int:02d}"
            
            questions_list.append({
                "id": q_id,
                "paper_id": paper_id,
                "question_number": f"Q{q_num_int}",
                "question_text": q_text,
                "marks": marks,
                "unit": unit,
                "primary_topic": primary_topic,
                "subtopics": ", ".join(subtopics),
                "difficulty": diff,
                "question_type": q_type,
                "year": yr,
                "semester": paper["semester"]
            })

            # Associate primary topic and subtopics
            for st in subtopics:
                if st in topic_id_map:
                    question_topic_links.append((q_id, topic_id_map[st]))

    return SEED_PAPERS, topics_list, questions_list, question_topic_links
