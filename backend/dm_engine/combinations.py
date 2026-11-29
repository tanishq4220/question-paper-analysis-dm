"""
Unit 3: Combinations, Combinations with Repetition, Binomial Coefficients & Identities
"""
import math
from typing import Dict, Any

def combination(n: int, r: int) -> Dict[str, Any]:
    """
    C(n, r) = n! / (r! * (n - r)!)
    """
    if n < 0 or r < 0:
        return {"error": "n and r must be non-negative integers"}
    if r > n:
        return {
            "n": n, "r": r, "result": 0,
            "error": "r cannot exceed n in combination without repetition"
        }
        
    n_fact = math.factorial(n)
    r_fact = math.factorial(r)
    n_minus_r_fact = math.factorial(n - r)
    result = n_fact // (r_fact * n_minus_r_fact)
    
    # Numerator & denominator expansion
    num_factors = [str(n - i) for i in range(r)]
    den_factors = [str(i + 1) for i in range(r)]
    
    num_str = " × ".join(num_factors) if num_factors else "1"
    den_str = " × ".join(den_factors) if den_factors else "1"
    
    # Symmetry property C(n, r) = C(n, n-r)
    symm_r = n - r
    
    return {
        "concept": "Combinations (Unordered Selection)",
        "formula": "C(n, r) = n! / (r! × (n − r)!)",
        "notation": f"C({n}, {r}) or ({n} choose {r})",
        "n": n,
        "r": r,
        "n_factorial": n_fact,
        "r_factorial": r_fact,
        "n_minus_r_factorial": n_minus_r_fact,
        "expanded_fraction": f"({num_str}) / ({den_str})",
        "calculation_steps": [
            f"Step 1: Formula C({n}, {r}) = {n}! / ({r}! × ({n} − {r})!)",
            f"Step 2: Cancel ({n} − {r})! from numerator and denominator",
            f"Step 3: Compute ({num_str}) / ({den_str}) = {result}"
        ],
        "result": result,
        "symmetry_property": {
            "identity": f"C({n}, {r}) = C({n}, {symm_r})",
            "proof": f"{n}! / ({r}! × {symm_r}!) = {n}! / ({symm_r}! × {r}!) = {result}"
        },
        "explanation": f"There are exactly {result} distinct ways to select a subset of {r} questions from an available pool of {n} questions without regard to order."
    }

def combination_with_repetition(n: int, r: int) -> Dict[str, Any]:
    """
    C(r + n - 1, r) = (r + n - 1)! / (r! * (n - 1)!)
    Also stars and bars theorem.
    """
    if n <= 0 or r < 0:
        return {"error": "n must be > 0 and r must be >= 0"}
    
    total_slots = r + n - 1
    comb_res = combination(total_slots, r)
    
    return {
        "concept": "Combinations with Repetition (Multisets / Stars & Bars)",
        "formula": "C(n + r − 1, r) = (n + r − 1)! / (r! × (n − 1)!)",
        "n_categories": n,
        "r_selections": r,
        "equivalent_combination": f"C({total_slots}, {r})",
        "result": comb_res["result"],
        "calculation_str": f"C({n} + {r} − 1, {r}) = C({total_slots}, {r}) = {comb_res['result']}",
        "explanation": f"Selecting {r} items from {n} categories with unrestricted repetition yields {comb_res['result']} combinations."
    }
