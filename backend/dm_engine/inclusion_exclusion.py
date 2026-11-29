"""
Unit 1 & Unit 3: Principle of Inclusion and Exclusion (PIE)
"""
from typing import Dict, Any, Set, List

def calculate_inclusion_exclusion_2sets(
    name_a: str, set_a: Set[Any], 
    name_b: str, set_b: Set[Any]
) -> Dict[str, Any]:
    """
    Computes PIE for 2 sets:
    |A ∪ B| = |A| + |B| − |A ∩ B|
    """
    card_a = len(set_a)
    card_b = len(set_b)
    intersection = set_a.intersection(set_b)
    card_inter = len(intersection)
    union = set_a.union(set_b)
    card_union = len(union)
    
    only_a = set_a - set_b
    only_b = set_b - set_a
    
    calc_union = card_a + card_b - card_inter
    
    return {
        "concept": "Principle of Inclusion and Exclusion (2 Sets)",
        "set_a_name": name_a,
        "set_b_name": name_b,
        "card_a": card_a,
        "card_b": card_b,
        "card_intersection": card_inter,
        "card_union": card_union,
        "formula": f"|{name_a} ∪ {name_b}| = |{name_a}| + |{name_b}| - |{name_a} ∩ {name_b}|",
        "calculation_steps": [
            f"Step 1: Add individual cardinalities: |{name_a}| + |{name_b}| = {card_a} + {card_b} = {card_a + card_b}",
            f"Step 2: Subtract intersection: ({card_a + card_b}) - {card_inter} = {calc_union}"
        ],
        "calculation_str": f"{card_a} + {card_b} - {card_inter} = {calc_union}",
        "result": calc_union,
        "verified": calc_union == card_union,
        "intersection_elements": sorted(list(intersection)),
        "only_a_elements": sorted(list(only_a)),
        "only_b_elements": sorted(list(only_b)),
        "all_union_elements": sorted(list(union)),
        "interpretation": f"There are {calc_union} unique questions mapped to {name_a} or {name_b}. {card_inter} question(s) cover both topics simultaneously."
    }

def calculate_inclusion_exclusion_3sets(
    name_a: str, set_a: Set[Any],
    name_b: str, set_b: Set[Any],
    name_c: str, set_c: Set[Any]
) -> Dict[str, Any]:
    """
    Computes PIE for 3 sets:
    |A ∪ B ∪ C| = |A| + |B| + |C| - |A ∩ B| - |A ∩ C| - |B ∩ C| + |A ∩ B ∩ C|
    """
    card_a = len(set_a)
    card_b = len(set_b)
    card_c = len(set_c)
    
    ab = set_a.intersection(set_b)
    ac = set_a.intersection(set_c)
    bc = set_b.intersection(set_c)
    abc = set_a.intersection(set_b).intersection(set_c)
    
    union = set_a.union(set_b).union(set_c)
    
    calc_union = card_a + card_b + card_c - len(ab) - len(ac) - len(bc) + len(abc)
    
    return {
        "concept": "Principle of Inclusion and Exclusion (3 Sets)",
        "set_a_name": name_a,
        "set_b_name": name_b,
        "set_c_name": name_c,
        "card_a": card_a,
        "card_b": card_b,
        "card_c": card_c,
        "card_ab": len(ab),
        "card_ac": len(ac),
        "card_bc": len(bc),
        "card_abc": len(abc),
        "formula": f"|{name_a} ∪ {name_b} ∪ {name_c}| = |{name_a}| + |{name_b}| + |{name_c}| - (|{name_a} ∩ {name_b}| + |{name_a} ∩ {name_c}| + |{name_b} ∩ {name_c}|) + |{name_a} ∩ {name_b} ∩ {name_c}|",
        "calculation_str": f"{card_a} + {card_b} + {card_c} - ({len(ab)} + {len(ac)} + {len(bc)}) + {len(abc)} = {calc_union}",
        "result": calc_union,
        "verified": calc_union == len(union),
        "triple_intersection_elements": sorted(list(abc)),
        "ab_intersection_elements": sorted(list(ab)),
        "ac_intersection_elements": sorted(list(ac)),
        "bc_intersection_elements": sorted(list(bc)),
        "union_elements": sorted(list(union)),
        "interpretation": f"A total of {calc_union} questions span across {name_a}, {name_b}, and {name_c}. {len(abc)} question(s) intersect all three categories."
    }
