"""
Unit 1: Cardinality analysis and comparisons
"""
from typing import Dict, Any, List

def calculate_cardinality(elements: List[Any], name: str = "S") -> Dict[str, Any]:
    """
    Computes |S| (cardinality of S)
    """
    unique_elements = set(elements)
    size = len(unique_elements)
    return {
        "set_name": name,
        "symbol": f"|{name}|",
        "cardinality": size,
        "raw_count": len(elements),
        "has_duplicates": len(elements) != size,
        "explanation": f"The cardinality |{name}| equals {size} distinct elements."
    }

def compare_cardinalities(set_a: Dict[str, Any], set_b: Dict[str, Any]) -> Dict[str, Any]:
    """
    Compares two sets: equal size (|A| = |B|), greater or lesser
    """
    card_a = set_a["cardinality"]
    card_b = set_b["cardinality"]
    
    if card_a == card_b:
        relation = "equivalent (|A| = |B|)"
        symbol = "↔"
    elif card_a > card_b:
        relation = "strictly greater (|A| > |B|)"
        symbol = ">"
    else:
        relation = "strictly smaller (|A| < |B|)"
        symbol = "<"
        
    return {
        "cardinality_A": card_a,
        "cardinality_B": card_b,
        "relation": relation,
        "symbol": symbol,
        "difference": abs(card_a - card_b),
        "is_equivalent": card_a == card_b
    }
