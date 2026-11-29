"""
Unit 2: Functions, Function Properties (Injective, Surjective, Bijective), Composition, and Inverses
f : Q → T where each question maps to its primary topic
"""
from typing import List, Dict, Any, Tuple
from collections import defaultdict

def analyze_question_topic_function(
    questions: List[Dict[str, Any]], 
    all_topics: List[str]
) -> Dict[str, Any]:
    """
    Analyzes f : Q → T where f(q) = primary_topic
    Evaluates:
    - Well-defined function test (each question maps to exactly one primary topic)
    - Domain: Q (|Domain| = n)
    - Codomain: T (|Codomain| = m)
    - Range: { f(q) | q ∈ Q } (|Range| ≤ m)
    - Injective (One-to-One): f(x) = f(y) ⇒ x = y
    - Surjective (Onto): Range == Codomain
    - Bijective: Injective and Surjective
    - Detailed mathematical proofs/counterexamples for each property
    """
    domain = [q["id"] for q in questions]
    codomain = sorted(list(set(all_topics)))
    
    # Mapping
    mapping = {}
    topic_to_questions = defaultdict(list)
    
    for q in questions:
        qid = q["id"]
        primary = q.get("primary_topic") or (q.get("topics", ["General"])[0] if q.get("topics") else "General")
        mapping[qid] = primary
        topic_to_questions[primary].append(qid)
        
    range_set = sorted(list(set(mapping.values())))
    
    # Injective check:
    # A function is one-to-one iff each topic in range is mapped from at most ONE question.
    collisions = {topic: q_list for topic, q_list in topic_to_questions.items() if len(q_list) > 1}
    is_injective = len(collisions) == 0 and len(domain) > 0
    
    injective_reason = ""
    if is_injective:
        injective_reason = "Function f is INJECTIVE: Every question maps to a distinct unique topic."
    else:
        sample_collision_topic, sample_q_list = next(iter(collisions.items())) if collisions else ("None", [])
        injective_reason = (
            f"Function f is NOT INJECTIVE because multiple questions map to the same topic. "
            f"For example, f({sample_q_list[0]}) = f({sample_q_list[1]}) = '{sample_collision_topic}', but {sample_q_list[0]} ≠ {sample_q_list[1]}."
        )
        
    # Surjective check:
    # A function is onto iff Range == Codomain
    uncovered_topics = sorted(list(set(codomain) - set(range_set)))
    is_surjective = len(uncovered_topics) == 0 and len(codomain) > 0
    
    surjective_reason = ""
    if is_surjective:
        surjective_reason = f"Function f is SURJECTIVE (ONTO): Every topic in codomain T is mapped by at least one question (|Range| = |Codomain| = {len(codomain)})."
    else:
        surjective_reason = (
            f"Function f is NOT SURJECTIVE because {len(uncovered_topics)} topic(s) in codomain T have no question assigned. "
            f"Uncovered topic(s): {', '.join(uncovered_topics[:3])}{'...' if len(uncovered_topics) > 3 else ''}."
        )
        
    # Bijective check
    is_bijective = is_injective and is_surjective
    bijective_reason = ""
    if is_bijective:
        bijective_reason = "Function f is BIJECTIVE (one-to-one correspondence): An exact 1-to-1 match exists between Q and T. Hence f is invertible (f⁻¹ exists)."
    else:
        bijective_reason = f"Function f is NOT BIJECTIVE because it is {'neither injective nor surjective' if not is_injective and not is_surjective else ('not injective' if not is_injective else 'not surjective')}."
        
    # Visual mapping pairs sample
    sample_mappings = [
        {
            "question_id": qid,
            "topic": mapping[qid],
            "question_number": next((q.get("question_number", qid) for q in questions if q["id"] == qid), qid)
        }
        for qid in domain[:25]
    ]
    
    return {
        "concept": "Function Mapping f : Q → T",
        "notation": "f : Q → T",
        "domain_size": len(domain),
        "codomain_size": len(codomain),
        "range_size": len(range_set),
        "domain_sample": domain[:10],
        "codomain": codomain,
        "range": range_set,
        "is_injective": is_injective,
        "injective_analysis": injective_reason,
        "collision_count": len(collisions),
        "is_surjective": is_surjective,
        "surjective_analysis": surjective_reason,
        "uncovered_topics_count": len(uncovered_topics),
        "uncovered_topics": uncovered_topics,
        "is_bijective": is_bijective,
        "bijective_analysis": bijective_reason,
        "is_invertible": is_bijective,
        "sample_mappings": sample_mappings,
        "topic_distribution": [
            {"topic": t, "count": len(topic_to_questions[t])} 
            for t in sorted(topic_to_questions.keys(), key=lambda x: len(topic_to_questions[x]), reverse=True)
        ]
    }
