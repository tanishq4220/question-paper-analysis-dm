"""
Supporting Similarity Engine:
Calculates TF-IDF vectorization, Cosine Similarity, and Jaccard Set Similarity.
Implements pure mathematical Vector Space Model and Set Overlap:
- Jaccard Index: J(A, B) = |A ∩ B| / |A ∪ B| (Set Theory Unit 1)
- Cosine Similarity: cos(θ) = (A · B) / (||A|| ||B||)
No heavy external binary dependencies. Extremely fast and deterministic.
"""
from typing import List, Dict, Any, Tuple
import math
import re
from collections import Counter

STOP_WORDS = {
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", 
    "any", "are", "as", "at", "be", "because", "been", "before", "being", "below", 
    "between", "both", "but", "by", "could", "did", "do", "does", "doing", "down", 
    "during", "each", "few", "for", "from", "further", "had", "has", "have", "having", 
    "he", "her", "here", "hers", "herself", "him", "himself", "his", "how", "i", "if", 
    "in", "into", "is", "it", "its", "itself", "let", "me", "more", "most", "my", 
    "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", 
    "ought", "our", "ours", "ourselves", "out", "over", "own", "same", "she", "should", 
    "so", "some", "such", "than", "that", "the", "their", "theirs", "them", "themselves", 
    "then", "there", "these", "they", "this", "those", "through", "to", "too", "under", 
    "until", "up", "very", "was", "we", "were", "what", "when", "where", "which", 
    "while", "who", "whom", "why", "with", "would", "you", "your", "yours", "yourself"
}

def tokenize(text: str) -> List[str]:
    words = re.findall(r'[a-zA-Z0-9]+', text.lower())
    return [w for w in words if w not in STOP_WORDS and len(w) > 1]

def compute_cosine_similarity(vec1: Dict[str, float], vec2: Dict[str, float]) -> float:
    dot_product = sum(vec1[k] * vec2[k] for k in vec1 if k in vec2)
    norm1 = math.sqrt(sum(v * v for v in vec1.values()))
    norm2 = math.sqrt(sum(v * v for v in vec2.values()))
    if norm1 == 0 or norm2 == 0:
        return 0.0
    return dot_product / (norm1 * norm2)

def compute_question_similarities(
    questions: List[Dict[str, Any]], 
    threshold: float = 0.65
) -> List[Dict[str, Any]]:
    """
    Computes pairwise TF-IDF cosine similarities between questions across different years/papers.
    """
    if len(questions) < 2:
        return []

    # 1. Tokenize all questions
    doc_tokens = [tokenize(q.get("question_text", "")) for q in questions]
    n_docs = len(questions)

    # 2. Document Frequency (DF)
    df = Counter()
    for tokens in doc_tokens:
        unique_tokens = set(tokens)
        for t in unique_tokens:
            df[t] += 1

    # 3. Compute TF-IDF vectors
    tfidf_vectors = []
    for tokens in doc_tokens:
        tf = Counter(tokens)
        total_tokens = len(tokens) or 1
        vec = {}
        for t, count in tf.items():
            tf_val = count / total_tokens
            idf_val = math.log((1 + n_docs) / (1 + df[t])) + 1.0
            vec[t] = tf_val * idf_val
        tfidf_vectors.append(vec)

    # 4. Pairwise comparison
    similar_pairs = []
    for i in range(n_docs):
        for j in range(i + 1, n_docs):
            score = compute_cosine_similarity(tfidf_vectors[i], tfidf_vectors[j])
            q1 = questions[i]
            q2 = questions[j]

            # If question text is an exact string match (case-insensitive)
            if q1.get("question_text", "").strip().lower() == q2.get("question_text", "").strip().lower():
                score = 1.0

            if score >= threshold:
                sim_type = "Exact Match" if score >= 0.95 else ("High Similarity" if score >= 0.80 else "Moderate Rewording")
                similar_pairs.append({
                    "question_id": q1["id"],
                    "question_text": q1["question_text"],
                    "question_number": q1.get("question_number", ""),
                    "year_1": q1.get("year", 2024),
                    "similar_question_id": q2["id"],
                    "similar_question_text": q2["question_text"],
                    "similar_question_number": q2.get("question_number", ""),
                    "year_2": q2.get("year", 2024),
                    "similarity_score": round(score * 100, 1),
                    "similarity_type": sim_type,
                    "unit": q1.get("unit", 1),
                    "primary_topic": q1.get("primary_topic", "General")
                })

    similar_pairs.sort(key=lambda x: x["similarity_score"], reverse=True)
    return similar_pairs
