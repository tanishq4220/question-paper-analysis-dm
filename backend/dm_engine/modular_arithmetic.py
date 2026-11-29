"""
Unit 4: Modular Arithmetic Engine
Discrete Mathematics Course Project

Implements:
1. Division Algorithm (a = q * d + r)
2. Euclid's Algorithm for GCD (step-by-step)
3. Extended Euclid's Algorithm (Bézout coefficients: ax + by = gcd(a, b))
4. Modular Multiplicative Inverse (a^-1 mod m)
5. Fermat's Little Theorem (a^(p-1) ≡ 1 mod p)
6. Euler's Totient / Phi Function φ(n)
7. Chinese Remainder Theorem (CRT)
8. Prime Factorization & Fundamental Theorem of Arithmetic
"""

from typing import Dict, List, Tuple, Any
import math


def division_algorithm(a: int, d: int) -> Dict[str, Any]:
    """Computes quotient q and remainder r such that a = q * d + r with 0 <= r < |d|."""
    if d == 0:
        raise ValueError("Divisor d cannot be zero.")
    q = a // d
    r = a % d
    return {
        "a": a,
        "d": d,
        "quotient": q,
        "remainder": r,
        "equation": f"{a} = ({q} * {d}) + {r}",
        "valid": a == (q * d + r) and 0 <= r < abs(d)
    }


def prime_factorization(n: int) -> Dict[str, Any]:
    """Computes prime factors and powers: n = p1^k1 * p2^k2 * ..."""
    if n <= 1:
        return {"n": n, "factors": {}, "representation": str(n), "is_prime": False}
    
    factors: Dict[int, int] = {}
    temp = n
    d = 2
    while d * d <= temp:
        while temp % d == 0:
            factors[d] = factors.get(d, 0) + 1
            temp //= d
        d += 1
    if temp > 1:
        factors[temp] = factors.get(temp, 0) + 1

    repr_parts = [f"{p}^{k}" if k > 1 else f"{p}" for p, k in factors.items()]
    return {
        "n": n,
        "factors": factors,
        "representation": " * ".join(repr_parts),
        "is_prime": len(factors) == 1 and list(factors.values())[0] == 1
    }


def euclid_gcd_steps(a: int, b: int) -> Dict[str, Any]:
    """Traces Euclid's Algorithm step-by-step for finding gcd(a, b)."""
    orig_a, orig_b = a, b
    a, b = abs(a), abs(b)
    if a < b:
        a, b = b, a
    
    steps = []
    step_num = 1
    while b > 0:
        q = a // b
        r = a % b
        steps.append({
            "step": step_num,
            "a": a,
            "b": b,
            "quotient": q,
            "remainder": r,
            "equation": f"{a} = ({q} * {b}) + {r}"
        })
        a, b = b, r
        step_num += 1

    return {
        "a": orig_a,
        "b": orig_b,
        "gcd": a,
        "steps": steps,
        "step_count": len(steps)
    }


def extended_euclid(a: int, b: int) -> Dict[str, Any]:
    """Computes gcd(a,b) and Bézout coefficients x, y such that ax + by = gcd(a,b)."""
    orig_a, orig_b = a, b
    old_r, r = a, b
    old_s, s = 1, 0
    old_t, t = 0, 1

    steps = []
    while r != 0:
        q = old_r // r
        old_r, r = r, old_r - q * r
        old_s, s = s, old_s - q * s
        old_t, t = t, old_t - q * t
        steps.append({
            "quotient": q,
            "remainder": old_r,
            "s": old_s,
            "t": old_t
        })

    gcd_val = old_r
    x, y = old_s, old_t
    return {
        "a": orig_a,
        "b": orig_b,
        "gcd": gcd_val,
        "x": x,
        "y": y,
        "bezout_identity": f"({x} * {orig_a}) + ({y} * {orig_b}) = {gcd_val}",
        "steps": steps
    }


def modular_inverse(a: int, m: int) -> Dict[str, Any]:
    """Finds modular inverse a^-1 mod m using Extended Euclid."""
    if m <= 1:
        return {"exists": False, "reason": "Modulus m must be > 1"}
    
    ext = extended_euclid(a, m)
    if ext["gcd"] != 1:
        return {
            "a": a,
            "m": m,
            "gcd": ext["gcd"],
            "exists": False,
            "reason": f"gcd({a}, {m}) = {ext['gcd']} != 1 (numbers must be coprime)"
        }
    
    inv = ext["x"] % m
    return {
        "a": a,
        "m": m,
        "gcd": 1,
        "inverse": inv,
        "exists": True,
        "verification": f"({a} * {inv}) mod {m} = {(a * inv) % m}",
        "bezout_identity": ext["bezout_identity"]
    }


def euler_phi(n: int) -> Dict[str, Any]:
    """Calculates Euler's Totient function φ(n) = n * Π(1 - 1/p)."""
    if n <= 0:
        return {"n": n, "phi": 0, "coprimes": []}
    if n == 1:
        return {"n": 1, "phi": 1, "coprimes": [1], "formula": "phi(1) = 1"}

    factors_info = prime_factorization(n)
    factors = list(factors_info["factors"].keys())

    phi_val = n
    formula_parts = [str(n)]
    for p in factors:
        phi_val = phi_val * (p - 1) // p
        formula_parts.append(f"(1 - 1/{p})")

    # Find list of coprimes for demonstration
    coprimes = [k for k in range(1, min(n + 1, 100)) if math.gcd(k, n) == 1]

    return {
        "n": n,
        "phi": phi_val,
        "prime_factors": factors,
        "formula": f"phi({n}) = {' * '.join(formula_parts)} = {phi_val}",
        "coprimes_sample": coprimes[:30],
        "total_coprimes": phi_val
    }


def fermat_little_theorem(a: int, p: int) -> Dict[str, Any]:
    """Verifies a^(p-1) ≡ 1 (mod p) where p is prime and gcd(a, p) = 1."""
    p_info = prime_factorization(p)
    if not p_info["is_prime"]:
        return {
            "a": a,
            "p": p,
            "is_applicable": False,
            "reason": f"{p} is not a prime number."
        }
    if a % p == 0:
        return {
            "a": a,
            "p": p,
            "is_applicable": False,
            "reason": f"{a} is divisible by {p} (gcd != 1)."
        }

    power_val = pow(a, p - 1, p)
    full_power_str = f"{a}^{p-1} mod {p}"
    return {
        "a": a,
        "p": p,
        "is_applicable": True,
        "theorem_statement": f"Since {p} is prime and gcd({a}, {p}) = 1: {a}^({p}-1) ≡ 1 (mod {p})",
        "computed_val": power_val,
        "verified": power_val == 1
    }


def chinese_remainder_theorem(remainders: List[int], moduli: List[int]) -> Dict[str, Any]:
    """Solves system of congruences: x ≡ a_i (mod m_i).
    Moduli must be pairwise coprime.
    """
    if len(remainders) != len(moduli) or len(moduli) == 0:
        raise ValueError("Remainders and moduli lists must be non-empty and of equal length.")

    # Check pairwise coprime
    k = len(moduli)
    for i in range(k):
        for j in range(i + 1, k):
            if math.gcd(moduli[i], moduli[j]) != 1:
                return {
                    "solvable": False,
                    "error": f"Moduli {moduli[i]} and {moduli[j]} are not coprime (gcd = {math.gcd(moduli[i], moduli[j])})"
                }

    # Total product M
    M = 1
    for m in moduli:
        M *= m

    steps = []
    x = 0
    for i in range(k):
        a_i = remainders[i]
        m_i = moduli[i]
        M_i = M // m_i
        inv_info = modular_inverse(M_i, m_i)
        y_i = inv_info["inverse"]
        term = a_i * M_i * y_i
        x += term
        steps.append({
            "congruence": f"x ≡ {a_i} (mod {m_i})",
            "M_i": M_i,
            "inverse_y_i": y_i,
            "term": f"{a_i} * {M_i} * {y_i} = {term}"
        })

    solution = x % M
    return {
        "solvable": True,
        "M": M,
        "solution": solution,
        "general_solution": f"x ≡ {solution} (mod {M})",
        "congruences": [f"x ≡ {r} (mod {m})" for r, m in zip(remainders, moduli)],
        "steps": steps,
        "verification": [
            {"congruence": f"{solution} mod {m}", "result": solution % m, "expected": r}
            for r, m in zip(remainders, moduli)
        ]
    }
