"""
Unit 1: Set Theory Operations and Power Sets
"""
from typing import Set, Any, List, Dict
import itertools

def calculate_union(set_a: Set[Any], set_b: Set[Any]) -> Dict[str, Any]:
    """
    Computes A ∪ B = { x | x ∈ A ∨ x ∈ B }
    """
    result = set_a.union(set_b)
    return {
        "operation": "A ∪ B",
        "symbol": "∪",
        "formula": "A ∪ B = { x | x ∈ A ∨ x ∈ B }",
        "cardinality": len(result),
        "elements": sorted(list(result)),
        "step_by_step": f"Combining all distinct elements appearing in set A ({len(set_a)} elements) or set B ({len(set_b)} elements) gives {len(result)} total elements."
    }

def calculate_intersection(set_a: Set[Any], set_b: Set[Any]) -> Dict[str, Any]:
    """
    Computes A ∩ B = { x | x ∈ A ∧ x ∈ B }
    """
    result = set_a.intersection(set_b)
    return {
        "operation": "A ∩ B",
        "symbol": "∩",
        "formula": "A ∩ B = { x | x ∈ A ∧ x ∈ B }",
        "cardinality": len(result),
        "elements": sorted(list(result)),
        "is_disjoint": len(result) == 0,
        "step_by_step": f"Selecting elements common to both set A and set B yields {len(result)} items."
    }

def calculate_difference(set_a: Set[Any], set_b: Set[Any]) -> Dict[str, Any]:
    """
    Computes A \\ B = { x | x ∈ A ∧ x ∉ B }
    """
    result = set_a.difference(set_b)
    return {
        "operation": "A − B",
        "symbol": "−",
        "formula": "A − B = { x | x ∈ A ∧ x ∉ B }",
        "cardinality": len(result),
        "elements": sorted(list(result)),
        "step_by_step": f"Starting with elements of A and eliminating any element present in B yields {len(result)} items."
    }

def calculate_symmetric_difference(set_a: Set[Any], set_b: Set[Any]) -> Dict[str, Any]:
    """
    Computes A △ B = (A − B) ∪ (B − A) = { x | x ∈ A △ B }
    """
    result = set_a.symmetric_difference(set_b)
    return {
        "operation": "A △ B",
        "symbol": "△",
        "formula": "A △ B = (A − B) ∪ (B − A)",
        "cardinality": len(result),
        "elements": sorted(list(result)),
        "step_by_step": f"Taking elements present in A or B but not both results in {len(result)} elements."
    }

def calculate_power_set(elements: List[Any], max_limit: int = 8) -> Dict[str, Any]:
    """
    Given a set S, P(S) is the set of all subsets.
    |P(S)| = 2^|S|
    """
    sample = elements[:max_limit]
    n = len(sample)
    total_theoretical = 2 ** len(elements)
    
    subsets = []
    for r in range(n + 1):
        for combo in itertools.combinations(sample, r):
            subsets.append(list(combo))
            
    return {
        "base_set_cardinality": len(elements),
        "computed_sample_size": n,
        "total_theoretical_subsets": total_theoretical,
        "formula": f"|P(S)| = 2^{len(elements)} = {total_theoretical}",
        "subsets_sample": subsets,
        "explanation": f"For a set S with {len(elements)} elements, the power set P(S) contains exactly 2^{len(elements)} = {total_theoretical} subsets (including ∅ and S itself)."
    }

def verify_subset(set_a: Set[Any], set_b: Set[Any]) -> Dict[str, Any]:
    """
    Checks A ⊆ B and A ⊂ B
    """
    is_subset = set_a.issubset(set_b)
    is_proper = is_subset and (len(set_a) < len(set_b))
    return {
        "is_subset": is_subset,
        "is_proper_subset": is_proper,
        "notation": "A ⊂ B" if is_proper else ("A ⊆ B" if is_subset else "A ⊄ B"),
        "explanation": f"Every element of A is {'in' if is_subset else 'not in'} B."
    }
