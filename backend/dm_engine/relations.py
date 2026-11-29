"""
Unit 2: Relations, Binary Relations, Properties, and Equivalence
R ⊆ Q × T or R ⊆ S × S
"""
from typing import List, Tuple, Set, Dict, Any

def build_question_topic_relation(
    pairs: List[Tuple[str, str]], 
    all_questions: List[str], 
    all_topics: List[str]
) -> Dict[str, Any]:
    """
    Given pairs (question_id, topic_name), constructs:
    - Relation R ⊆ Q × T
    - Domain: { q ∈ Q | ∃ t ∈ T such that (q, t) ∈ R }
    - Codomain: T
    - Range: { t ∈ T | ∃ q ∈ Q such that (q, t) ∈ R }
    - Total possible pairs in Q × T: |Q| * |T|
    - Relation density: |R| / (|Q| * |T|)
    """
    r_set = set(pairs)
    domain = sorted(list({q for q, _ in r_set}))
    codomain = sorted(list(set(all_topics)))
    range_set = sorted(list({t for _, t in r_set}))
    
    total_cartesian = len(all_questions) * len(all_topics)
    density = (len(r_set) / total_cartesian) if total_cartesian > 0 else 0.0
    
    return {
        "concept": "Binary Relation R ⊆ Q × T",
        "notation": "R ⊆ Q × T",
        "cardinality_R": len(r_set),
        "total_cartesian_product_size": total_cartesian,
        "relation_density_pct": round(density * 100, 2),
        "domain": domain,
        "domain_size": len(domain),
        "codomain": codomain,
        "codomain_size": len(codomain),
        "range": range_set,
        "range_size": len(range_set),
        "unmapped_questions": sorted(list(set(all_questions) - set(domain))),
        "unmapped_topics": sorted(list(set(all_topics) - set(range_set))),
        "pairs_sample": sorted(list(r_set))[:50],
        "explanation": f"The relation R connects questions to discrete mathematics topics. |R| = {len(r_set)} active pairs out of |Q × T| = {total_cartesian} possible ordered pairs ({round(density * 100, 2)}% coverage)."
    }

def analyze_endorelation_properties(elements: List[str], pairs: List[Tuple[str, str]]) -> Dict[str, Any]:
    """
    For a relation R on set A (R ⊆ A × A):
    Evaluates:
    - Reflexive: ∀ a ∈ A, (a,a) ∈ R
    - Irreflexive: ∀ a ∈ A, (a,a) ∉ R
    - Symmetric: ∀ a,b, (a,b) ∈ R ⇒ (b,a) ∈ R
    - Antisymmetric: ∀ a,b, (a,b) ∈ R ∧ (b,a) ∈ R ⇒ a = b
    - Asymmetric: ∀ a,b, (a,b) ∈ R ⇒ (b,a) ∉ R
    - Transitive: ∀ a,b,c, (a,b) ∈ R ∧ (b,c) ∈ R ⇒ (a,c) ∈ R
    - Equivalence: Reflexive + Symmetric + Transitive
    - Partial Order: Reflexive + Antisymmetric + Transitive
    """
    s = set(elements)
    r = set(pairs)
    
    # Reflexivity
    missing_reflexive = [a for a in s if (a, a) not in r]
    is_reflexive = len(missing_reflexive) == 0
    is_irreflexive = all((a, a) not in r for a in s)
    
    # Symmetry & Antisymmetry
    missing_symmetric = []
    violation_antisymmetric = []
    for a, b in r:
        if (b, a) not in r:
            missing_symmetric.append((a, b))
        elif a != b:
            violation_antisymmetric.append((a, b))
            
    is_symmetric = len(missing_symmetric) == 0
    is_antisymmetric = len(violation_antisymmetric) == 0
    is_asymmetric = is_irreflexive and is_antisymmetric
    
    # Transitivity
    missing_transitive = []
    for a, b in r:
        for c, d in r:
            if b == c and (a, d) not in r:
                missing_transitive.append((a, b, d))
    is_transitive = len(missing_transitive) == 0
    
    is_equivalence = is_reflexive and is_symmetric and is_transitive
    is_partial_order = is_reflexive and is_antisymmetric and is_transitive
    
    # Equivalence classes if equivalence
    equiv_classes = {}
    if is_equivalence:
        visited = set()
        for a in s:
            if a not in visited:
                eq_class = sorted([b for b in s if (a, b) in r])
                for member in eq_class:
                    visited.add(member)
                equiv_classes[f"[{a}]"] = eq_class
                
    return {
        "set_size": len(s),
        "relation_size": len(r),
        "is_reflexive": is_reflexive,
        "missing_reflexive": missing_reflexive[:5],
        "is_irreflexive": is_irreflexive,
        "is_symmetric": is_symmetric,
        "missing_symmetric": missing_symmetric[:5],
        "is_antisymmetric": is_antisymmetric,
        "violation_antisymmetric": violation_antisymmetric[:5],
        "is_asymmetric": is_asymmetric,
        "is_transitive": is_transitive,
        "missing_transitive": missing_transitive[:5],
        "is_equivalence": is_equivalence,
        "is_partial_order": is_partial_order,
        "equivalence_classes": equiv_classes
    }
