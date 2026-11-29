"""
Repetition and Similarity Analysis:
Identifies exact matches (normalized text) and similar reworded questions (TF-IDF cosine similarity as supporting).
Also tracks repeated core topics across examination years.
"""
import re
from typing import List, Dict, Any, Tuple
from collections import defaultdict

def normalize_text(text: str) -> str:
    """Removes punctuation, question prefixes, extra whitespace and lowercases."""
    text = re.sub(r'^(Q\s*\d+|Question\s*\d+|\d+\.)[:\.\s]*', '', text, flags=re.IGNORECASE)
    text = re.sub(r'[^a-zA-Z0-9\s]', ' ', text)
    tokens = text.lower().split()
    return " ".join(tokens)

def analyze_repetitions_and_similarity(
    questions: List[Dict[str, Any]], 
    similarity_pairs: List[Dict[str, Any]] = None
) -> Dict[str, Any]:
    """
    Groups questions by:
    1. Exact repetition (normalized text match across years)
    2. Similar / reworded questions (high cosine similarity)
    3. Repeated topics across examination years
    """
    # 1. Exact repetitions
    text_to_questions = defaultdict(list)
    for q in questions:
        norm = normalize_text(q.get("question_text", ""))
        text_to_questions[norm].append(q)
        
    exact_repetitions = []
    for norm, q_list in text_to_questions.items():
        if len(q_list) > 1:
            years = sorted(list({q.get("year", 0) for q in q_list}))
            exact_repetitions.append({
                "representative_text": q_list[0].get("question_text"),
                "occurrences": len(q_list),
                "years": years,
                "units": sorted(list({q.get("unit", 1) for q in q_list})),
                "primary_topic": q_list[0].get("primary_topic", "General"),
                "question_ids": [q["id"] for q in q_list],
                "question_numbers": [q.get("question_number", "") for q in q_list]
            })
            
    exact_repetitions.sort(key=lambda x: x["occurrences"], reverse=True)
    
    # 2. Topic repetition across years
    topic_year_counts = defaultdict(lambda: defaultdict(int))
    for q in questions:
        topic = q.get("primary_topic", "General")
        yr = q.get("year", 2024)
        topic_year_counts[topic][yr] += 1
        
    repeated_topics = []
    total_distinct_years = len({q.get("year") for q in questions if q.get("year")}) or 1
    
    for topic, years_dict in topic_year_counts.items():
        years_present = sorted(list(years_dict.keys()))
        total_q = sum(years_dict.values())
        repeated_topics.append({
            "topic": topic,
            "years_appeared": years_present,
            "years_count": len(years_present),
            "total_questions": total_q,
            "appearance_ratio": f"{len(years_present)}/{total_distinct_years} years",
            "recurrence_rate_pct": round((len(years_present) / total_distinct_years) * 100, 1)
        })
    repeated_topics.sort(key=lambda x: (x["years_count"], x["total_questions"]), reverse=True)
    
    # 3. Similar / Reworded pairs
    similar_pairs_list = similarity_pairs or []
    
    return {
        "total_questions_analyzed": len(questions),
        "exact_repetitions_count": len(exact_repetitions),
        "exact_repetitions": exact_repetitions,
        "similar_questions_count": len(similar_pairs_list),
        "similar_questions": similar_pairs_list,
        "repeated_topics": repeated_topics,
        "observations": [
            f"Detected {len(exact_repetitions)} exact question recurrence patterns across multiple years.",
            f"Topic '{repeated_topics[0]['topic'] if repeated_topics else 'N/A'}' has highest recurrence frequency."
        ]
    }
