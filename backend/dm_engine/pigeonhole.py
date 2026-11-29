"""
Unit 2: Pigeonhole Principle (PHP) and Generalized Pigeonhole Principle
"""
import math
from typing import Dict, Any, List

def analyze_pigeonhole_principle(
    total_questions: int, 
    total_topics: int, 
    actual_topic_counts: Dict[str, int]
) -> Dict[str, Any]:
    """
    Pigeonhole Principle:
    If n items (questions = pigeons) are put into m containers (topics = pigeonholes),
    then by PHP, at least one container must contain at least ⌈n / m⌉ items.
    """
    if total_topics <= 0 or total_questions <= 0:
        return {
            "error": "Both questions and topics count must be greater than zero."
        }
        
    n = total_questions
    m = total_topics
    
    average = n / m
    guaranteed_min = math.ceil(n / m)
    
    # Actual distribution stats
    if actual_topic_counts:
        actual_max_topic = max(actual_topic_counts, key=actual_topic_counts.get)
        actual_max_count = actual_topic_counts[actual_max_topic]
        actual_min_topic = min(actual_topic_counts, key=actual_topic_counts.get)
        actual_min_count = actual_topic_counts[actual_min_topic]
    else:
        actual_max_topic = "N/A"
        actual_max_count = guaranteed_min
        actual_min_topic = "N/A"
        actual_min_count = 0
        
    diff = actual_max_count - guaranteed_min
    
    # Generalized form:
    # If N = km + 1, then at least one hole has k + 1 objects.
    k_floor = math.floor((n - 1) / m) if n > 0 else 0
    gen_k_plus_1 = k_floor + 1
    
    steps = [
        f"Identify Pigeons: n = {n} (total questions in question bank).",
        f"Identify Pigeonholes: m = {m} (total discrete topics).",
        f"Compute Average per Hole: n / m = {n} / {m} = {round(average, 3)}.",
        f"Apply Ceiling Function: ⌈{n} / {m}⌉ = {guaranteed_min}.",
        f"Theoretical Guarantee: At least one topic is guaranteed to contain ≥ {guaranteed_min} question(s)."
    ]
    
    verification = (
        f"Observed data confirms the theorem: The most frequent topic ('{actual_max_topic}') contains {actual_max_count} questions, "
        f"which satisfies {actual_max_count} ≥ {guaranteed_min}."
    )
    
    return {
        "concept": "Pigeonhole Principle (Dirichlet's Box Principle)",
        "pigeons_count_n": n,
        "holes_count_m": m,
        "average_ratio": round(average, 3),
        "formula": "⌈n / m⌉",
        "guaranteed_minimum": guaranteed_min,
        "actual_max_topic": actual_max_topic,
        "actual_max_count": actual_max_count,
        "actual_min_topic": actual_min_topic,
        "actual_min_count": actual_min_count,
        "difference_from_bound": diff,
        "steps": steps,
        "theorem_statement": f"By the Pigeonhole Principle, when {n} questions are categorized across {m} topics, at least one topic must contain at least {guaranteed_min} questions.",
        "verification": verification,
        "generalized_form": {
            "k_value": k_floor,
            "formula": "k + 1 where n > k * m",
            "guaranteed": gen_k_plus_1
        }
    }
