"""
Unit 3: Counting Principles - Sum Rule, Product Rule, and Question Paper Selection Simulator
"""
from typing import Dict, Any, List
from .combinations import combination

def sum_rule(choices: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Sum Rule:
    If task 1 can be done in n1 ways, task 2 in n2 ways, and the tasks cannot be done at the same time (disjoint: A ∩ B = ∅),
    then there are n1 + n2 + ... + nm ways to do one of these tasks.
    |A ∪ B| = |A| + |B|
    """
    total = sum(c.get("count", 0) for c in choices)
    labels = [c.get("name", f"Option {i+1}") for i, c in enumerate(choices)]
    counts = [c.get("count", 0) for c in choices]
    
    expr = " + ".join(str(c) for c in counts)
    
    return {
        "concept": "The Sum Rule (Disjoint OR Principle)",
        "formula": "|A1 ∪ A2 ∪ ... ∪ Am| = |A1| + |A2| + ... + |Am| (when Ai ∩ Aj = ∅)",
        "categories": choices,
        "expression": f"{expr} = {total}",
        "result": total,
        "calculation_steps": [
            f"Identify mutually exclusive alternatives: {', '.join(labels)}",
            f"Add independent choices: {expr}",
            f"Total available selections = {total}"
        ],
        "explanation": f"Since selecting from these units/topics is mutually exclusive (OR), by the Sum Rule there are exactly {total} possible single-question choices."
    }

def product_rule(tasks: List[Dict[str, Any]]) -> Dict[str, Any]:
    """
    Product Rule:
    If a procedure can be broken down into a sequence of tasks T1, T2, ..., Tm,
    and task Ti can be done in ni ways, then the procedure can be done in n1 * n2 * ... * nm ways.
    |A1 × A2 × ... × Am| = |A1| × |A2| × ... × |Am|
    """
    if not tasks:
        return {"result": 0, "error": "No tasks provided"}
        
    total = 1
    counts = []
    labels = []
    for i, t in enumerate(tasks):
        cnt = t.get("count", 0)
        total *= cnt
        counts.append(cnt)
        labels.append(t.get("name", f"Task {i+1}"))
        
    expr = " × ".join(str(c) for c in counts)
    
    return {
        "concept": "The Product Rule (Sequential AND Principle)",
        "formula": "|A1 × A2 × ... × Am| = |A1| × |A2| × ... × |Am|",
        "stages": tasks,
        "expression": f"{expr} = {total}",
        "result": total,
        "calculation_steps": [
            f"Define sequential stages: {', '.join(labels)}",
            f"Multiply ways at each step: {expr}",
            f"Total combined outcomes = {total}"
        ],
        "explanation": f"Since each stage must be completed sequentially (AND), by the Product Rule there are {total} distinct complete combinations."
    }

def question_paper_selection_simulator(
    unit1_available: int, unit1_choose: int,
    unit2_available: int, unit2_choose: int,
    unit3_available: int, unit3_choose: int
) -> Dict[str, Any]:
    """
    Question-Paper Selection Simulator:
    Computes total unique examination question papers that can be generated:
    Total Papers = C(n1, x) × C(n2, y) × C(n3, z)
    Combines Combination Rule with the Product Rule!
    """
    c1 = combination(unit1_available, unit1_choose)
    c2 = combination(unit2_available, unit2_choose)
    c3 = combination(unit3_available, unit3_choose)
    
    val1 = c1.get("result", 0)
    val2 = c2.get("result", 0)
    val3 = c3.get("result", 0)
    
    total_papers = val1 * val2 * val3
    
    return {
        "concept": "Examination Paper Generation Simulator (Combinations + Product Rule)",
        "formula": "Total Configurations = C(n1, x) × C(n2, y) × C(n3, z)",
        "parameters": {
            "unit1": {"available": unit1_available, "choose": unit1_choose, "combinations": val1},
            "unit2": {"available": unit2_available, "choose": unit2_choose, "combinations": val2},
            "unit3": {"available": unit3_available, "choose": unit3_choose, "combinations": val3}
        },
        "calculation_steps": [
            f"Unit 1 selection ways: C({unit1_available}, {unit1_choose}) = {val1}",
            f"Unit 2 selection ways: C({unit2_available}, {unit2_choose}) = {val2}",
            f"Unit 3 selection ways: C({unit3_available}, {unit3_choose}) = {val3}",
            f"By Product Rule across independent units: {val1} × {val2} × {val3} = {total_papers}"
        ],
        "calculation_str": f"{val1} × {val2} × {val3} = {total_papers:,}",
        "total_unique_papers": total_papers,
        "explanation": (
            f"A student or examiner choosing {unit1_choose} of {unit1_available} from Unit 1, "
            f"{unit2_choose} of {unit2_available} from Unit 2, and {unit3_choose} of {unit3_available} from Unit 3 "
            f"yields {total_papers:,} unique examination paper permutations."
        )
    }
