"""
Deterministic Question Classifier for Discrete Mathematics Course (Units 1 to 6)
Maps questions to Unit 1 through Unit 6 and assigns primary topic and subtopics.
"""
import re
from typing import Dict, List, Tuple, Any

TOPIC_CATALOG = {
    # Unit 1: Set Theory and Logic
    "Sets": {"unit": 1, "keywords": ["set", "subsets", "proper subset", "universal set", "null set", "empty set", "roster", "tabular form", "set builder", "countable and uncountable", "bounded and unbounded"]},
    "Set Operations": {"unit": 1, "keywords": ["union", "intersection", "complement", "relative complement", "symmetric difference", "cartesian product", "disjoint set", "overlapping"]},
    "Cardinality": {"unit": 1, "keywords": ["cardinality", "cardinal number", "size of set", "finite set", "infinite set", "countably", "uncountable", "multiset", "diagonalization"]},
    "Inclusion-Exclusion": {"unit": 1, "keywords": ["inclusion-exclusion", "subtraction rule", "|a u b|", "venn diagram", "principle of inclusion", "neither", "at least one of"]},
    "Power Sets": {"unit": 1, "keywords": ["power set", "p(s)", "2^n", "subsets of s", "all subsets"]},
    "Propositional Logic": {"unit": 1, "keywords": ["proposition", "truth table", "tautology", "contradiction", "contingency", "connectives", "disjunction", "conjunction", "negation", "implication", "biconditional"]},
    "Propositional Equivalence": {"unit": 1, "keywords": ["logically equivalent", "de morgan", "inverse", "converse", "contra-positive", "contrapositive", "truth values", "rules of inference", "predicates and quantifiers"]},
    "Mathematical Induction": {"unit": 1, "keywords": ["mathematical induction", "induction", "base step", "inductive step", "p(k)", "p(k+1)", "domino effect", "prove for all n", "program correctness"]},
    "Strong Induction": {"unit": 1, "keywords": ["strong induction", "well-ordering", "well ordered", "proof by contradiction", "contraposition"]},

    # Unit 2: Relations and Functions
    "Relations": {"unit": 2, "keywords": ["relation", "binary relation", "ordered pair", "domain", "codomain", "range", "r subset", "q x t", "n-ary relation"]},
    "Relation Representation": {"unit": 2, "keywords": ["zero-one matrix", "digraph", "matrix representation", "directed graph", "adjacency matrix of relation", "tabular representation"]},
    "Equivalence Relations": {"unit": 2, "keywords": ["equivalence relation", "equivalence class", "reflexive", "symmetric", "transitive", "congruence modulo", "partition of a set"]},
    "Closures": {"unit": 2, "keywords": ["closure", "reflexive closure", "symmetric closure", "transitive closure", "connectivity relation"]},
    "Warshall Algorithm": {"unit": 2, "keywords": ["warshall", "transitive closures using warshall", "w0", "w1", "intermediate vertex", "reachability"]},
    "Partial Ordering": {"unit": 2, "keywords": ["partial order", "poset", "partially ordered", "comparable", "incomparable", "total order", "chain", "antichain"]},
    "Hasse Diagrams": {"unit": 2, "keywords": ["hasse diagram", "maximal", "minimal", "greatest element", "least element", "lub", "glb", "upper bound", "lower bound"]},
    "Lattices": {"unit": 2, "keywords": ["lattice", "complete lattice", "least upper bound and greatest lower bound"]},
    "Functions": {"unit": 2, "keywords": ["function", "mapping", "f: a -> b", "domain of f", "codomain of f", "range of f", "image", "preimage", "identity function", "partial function"]},
    "Injective Functions": {"unit": 2, "keywords": ["injective", "one-to-one", "injection", "distinct elements"]},
    "Surjective Functions": {"unit": 2, "keywords": ["surjective", "onto", "surjection", "all codomain elements"]},
    "Bijective Functions": {"unit": 2, "keywords": ["bijective", "bijection", "one-to-one correspondence", "invertible", "inverse function"]},
    "Composition": {"unit": 2, "keywords": ["composition of functions", "f o g", "g o f", "composite function"]},
    "Pigeonhole Principle": {"unit": 2, "keywords": ["pigeonhole", "dirichlet", "ceil(n/m)", "kn+1", "guaranteed at least", "pigeons", "holes", "generalized pigeonhole"]},

    # Unit 3: Counting Principles
    "Basic Counting": {"unit": 3, "keywords": ["basics of counting", "counting principles", "how many ways", "count number of"]},
    "Sum Rule": {"unit": 3, "keywords": ["sum rule", "disjoint tasks", "n1 + n2", "either or", "mutually exclusive"]},
    "Product Rule": {"unit": 3, "keywords": ["product rule", "sequence of tasks", "n * m", "license plate", "passwords", "bit strings of length"]},
    "Permutations": {"unit": 3, "keywords": ["permutation", "p(n,r)", "npr", "arrangement in sequence", "order matters", "circular permutation", "round table"]},
    "Combinations": {"unit": 3, "keywords": ["combination", "c(n,r)", "ncr", "n choose r", "unordered selection", "selection of items", "poker hands"]},
    "Binomial Coefficients": {"unit": 3, "keywords": ["binomial coefficient", "pascal", "c(n, r) = c(n, n-r)", "binomial identity", "pascals triangle"]},
    "Generalized Permutations": {"unit": 3, "keywords": ["permutations with repetition", "indistinguishable objects", "n! / (r1! r2!)", "rearrange letters in", "derangements"]},
    "Generalized Combinations": {"unit": 3, "keywords": ["combinations with repetition", "stars and bars", "c(r+n-1, r)", "multiset counting", "ramsey theorem", "mantel"]},

    # Unit 4: Modular Arithmetic
    "Division Algorithm": {"unit": 4, "keywords": ["division algorithm", "a = qd + r", "quotient and remainder", "divisibility", "divides", "a | b"]},
    "Primes and Factorization": {"unit": 4, "keywords": ["prime", "composite", "prime factorization", "fundamental theorem of arithmetic", "sieve of eratosthenes", "number of primes"]},
    "Euclid Algorithm": {"unit": 4, "keywords": ["euclid", "euclidean algorithm", "gcd", "greatest common divisor", "hcf", "coprime"]},
    "Extended Euclid Algorithm": {"unit": 4, "keywords": ["extended euclid", "bezout", "linear combination of gcd", "ax + by = gcd", "bezouts identity"]},
    "Modular Inverse": {"unit": 4, "keywords": ["modular inverse", "multiplicative inverse mod", "a^-1 mod m", "modular division"]},
    "Congruences": {"unit": 4, "keywords": ["congruence", "a ≡ b (mod m)", "congruent modulo", "linear congruence", "system of congruences"]},
    "Fermat Little Theorem": {"unit": 4, "keywords": ["fermat's little theorem", "fermat little theorem", "a^(p-1) mod p", "flt", "fermat"]},
    "Euler Phi Function": {"unit": 4, "keywords": ["euler's phi", "euler phi", "totient function", "phi(n)", "totient"]},
    "Chinese Remainder Theorem": {"unit": 4, "keywords": ["chinese remainder theorem", "crt", "pairwise coprime moduli", "system of linear congruences"]},

    # Unit 5: Graph Theory
    "Graph Representation": {"unit": 5, "keywords": ["graph representation", "adjacency matrix", "incidence matrix", "adjacency list", "directed and undirected", "digraph"]},
    "Degree and Handshaking": {"unit": 5, "keywords": ["degree of vertex", "handshaking lemma", "sum of degrees", "in-degree", "out-degree", "isolated vertex", "pendant vertex"]},
    "Paths and Cycles": {"unit": 5, "keywords": ["path in graph", "cycle in graph", "simple path", "length of path", "connected components", "subgraph"]},
    "Euler and Hamiltonian": {"unit": 5, "keywords": ["euler tour", "eulerian graph", "euler path", "hamiltonian tour", "hamiltonian cycle", "hamiltonian graph", "dirac's theorem"]},
    "Dijkstra Algorithm": {"unit": 5, "keywords": ["dijkstra", "shortest path", "single source shortest path", "weighted graph", "distance vector"]},
    "Planar Graphs": {"unit": 5, "keywords": ["planar graph", "planarity", "euler's formula for planar", "v - e + f = 2", "faces in planar graph", "kuratowski", "k3,3", "k5"]},
    "Graph Colouring": {"unit": 5, "keywords": ["graph colouring", "graph coloring", "chromatic number", "vertex colouring", "four colour theorem", "greedy colouring"]},
    "Bipartite Graphs": {"unit": 5, "keywords": ["bipartite graph", "2-colorable", "complete bipartite", "odd cycle bipartite", "km,n"]},

    # Unit 6: Trees
    "Tree Properties": {"unit": 6, "keywords": ["tree", "properties of trees", "acyclic connected", "n-1 edges", "leaf node", "internal vertex", "root of tree"]},
    "Binary Search Tree": {"unit": 6, "keywords": ["binary search tree", "bst", "insert in bst", "search in bst", "binary tree"]},
    "Tree Traversals": {"unit": 6, "keywords": ["tree traversal", "inorder", "preorder", "postorder", "in-order traversal", "pre-order traversal", "level order"]},
    "Decision Trees": {"unit": 6, "keywords": ["decision tree", "sorting comparison tree", "prefix codes"]},
    "Huffman Coding": {"unit": 6, "keywords": ["huffman coding", "huffman tree", "prefix code", "optimal prefix", "compression", "character frequency"]},
    "Spanning Trees": {"unit": 6, "keywords": ["spanning tree", "cut sets", "fundamental cut set", "fundamental circuit"]},
    "Minimum Spanning Tree": {"unit": 6, "keywords": ["minimum spanning tree", "mst", "kruskal", "prim", "kruskal's algorithm", "prim's algorithm", "greedy mst"]},
    "Max Flow Min Cut": {"unit": 6, "keywords": ["max flow", "min cut", "max flow min cut", "ford fulkerson", "transport network", "residual capacity", "augmenting path"]}
}

def classify_question_text(text: str) -> Dict[str, Any]:
    """
    Deterministically scores question text against discrete mathematics topics.
    Returns:
    - primary_topic
    - unit (1 to 6)
    - subtopics (list of matching topics)
    - confidence score
    """
    clean_text = text.lower()
    scores = {}
    
    for topic, info in TOPIC_CATALOG.items():
        score = 0
        for kw in info["keywords"]:
            if kw in clean_text:
                score += 3
            else:
                words = kw.split()
                if len(words) > 1 and all(w in clean_text for w in words):
                    score += 2
        if score > 0:
            scores[topic] = score
            
    if not scores:
        return {
            "primary_topic": "Sets",
            "unit": 1,
            "subtopics": ["Sets"],
            "confidence": 0.5
        }
        
    sorted_topics = sorted(scores.items(), key=lambda x: x[1], reverse=True)
    primary_topic = sorted_topics[0][0]
    unit = TOPIC_CATALOG[primary_topic]["unit"]
    subtopics = [t for t, sc in sorted_topics[:4]]
    
    return {
        "primary_topic": primary_topic,
        "unit": unit,
        "subtopics": subtopics,
        "confidence": min(1.0, sorted_topics[0][1] / 6.0)
    }
