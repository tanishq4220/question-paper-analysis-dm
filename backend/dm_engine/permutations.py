"""
Unit 3: Permutations, Repetitions, Indistinguishable Objects, Circular Permutations
"""
import math
from typing import Dict, Any, List

def permutation(n: int, r: int) -> Dict[str, Any]:
    """
    P(n, r) = n! / (n - r)!
    """
    if n < 0 or r < 0:
        return {"error": "n and r must be non-negative integers"}
    if r > n:
        return {
            "n": n, "r": r, "result": 0,
            "error": "r cannot exceed n in distinct permutations without repetition"
        }
        
    n_fact = math.factorial(n)
    n_minus_r_fact = math.factorial(n - r)
    result = n_fact // n_minus_r_fact
    
    # Product factors: n * (n-1) * ... * (n - r + 1)
    factors = [str(n - i) for i in range(r)]
    factor_str = " × ".join(factors) if factors else "1"
    
    return {
        "concept": "Permutations (Order Matters, Distinct Objects)",
        "formula": "P(n, r) = n! / (n - r)!",
        "n": n,
        "r": r,
        "n_factorial": n_fact,
        "n_minus_r_factorial": n_minus_r_fact,
        "expanded_factors": factor_str,
        "calculation_steps": [
            f"Step 1: Formula P({n}, {r}) = {n}! / ({n} - {r})!",
            f"Step 2: Simplify {n}! / {n - r}! = {factor_str}",
            f"Step 3: Multiply to obtain {result}"
        ],
        "result": result,
        "explanation": f"There are {result} ways to arrange {r} items chosen in order from a pool of {n} distinct items."
    }

def permutation_with_repetition(n: int, r: int) -> Dict[str, Any]:
    """
    P_rep(n, r) = n^r
    """
    if n < 0 or r < 0:
        return {"error": "n and r must be non-negative integers"}
    result = n ** r
    return {
        "concept": "Permutations with Repetition",
        "formula": "P(n, r) = n^r",
        "n": n,
        "r": r,
        "calculation": f"{n}^{r} = {result}",
        "result": result,
        "explanation": f"When each of the {r} positions can be filled by any of {n} choices with replacement, total arrangements = {result}."
    }

def permutation_indistinguishable(n: int, counts: List[int]) -> Dict[str, Any]:
    """
    P = n! / (r1! * r2! * ... * rk!)
    """
    if sum(counts) != n:
        return {"error": f"Sum of group counts ({sum(counts)}) must equal n ({n})."}
        
    n_fact = math.factorial(n)
    denom = 1
    denom_str_parts = []
    for c in counts:
        c_fact = math.factorial(c)
        denom *= c_fact
        denom_str_parts.append(f"{c}!")
        
    result = n_fact // denom
    return {
        "concept": "Permutations with Indistinguishable Objects",
        "formula": "n! / (r1! × r2! × ... × rk!)",
        "n": n,
        "counts": counts,
        "calculation_str": f"{n}! / ({' × '.join(denom_str_parts)}) = {n_fact} / {denom} = {result}",
        "result": result,
        "explanation": f"Arranging {n} items where groups of items are indistinguishable gives {result} unique patterns."
    }

def circular_permutation(n: int, has_reflection_symmetry: bool = False) -> Dict[str, Any]:
    """
    P_circ = (n - 1)! or (n - 1)! / 2 (e.g. keychains/necklaces)
    """
    if n <= 0:
        return {"error": "n must be a positive integer"}
    n_minus_1_fact = math.factorial(n - 1)
    result = n_minus_1_fact if not has_reflection_symmetry else (n_minus_1_fact // 2)
    formula = "(n - 1)!" if not has_reflection_symmetry else "(n - 1)! / 2"
    return {
        "concept": "Circular Permutation",
        "formula": formula,
        "n": n,
        "has_reflection_symmetry": has_reflection_symmetry,
        "result": result,
        "explanation": f"Arranging {n} items in a circle eliminates rotational duplicates yielding {result} distinct cyclical orders."
    }
