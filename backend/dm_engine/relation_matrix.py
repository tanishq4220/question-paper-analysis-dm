"""
Unit 2: Zero-One Relation Matrices, Matrix Operations, and Warshall's Algorithm
"""
from typing import List, Dict, Any, Tuple
import copy

def build_relation_matrix(
    questions: List[Dict[str, Any]], 
    topics: List[Dict[str, Any]], 
    pairs: List[Tuple[str, str]]
) -> Dict[str, Any]:
    """
    Constructs zero-one matrix M_R:
    M_R[i][j] = 1 if (Q_i, T_j) ∈ R else 0
    """
    q_ids = [q["id"] for q in questions]
    t_names = [t["topic_name"] for t in topics]
    
    pair_set = set(pairs)
    
    matrix = []
    row_sums = []
    
    for q in questions:
        row = []
        for t in topics:
            val = 1 if (q["id"], t["topic_name"]) in pair_set else 0
            row.append(val)
        matrix.append(row)
        row_sums.append(sum(row))
        
    col_sums = [sum(matrix[r][c] for r in range(len(questions))) for c in range(len(topics))]
    
    return {
        "concept": "Zero-One Relation Matrix MR",
        "formula": "MR[i,j] = 1 if (Qi, Tj) ∈ R else 0",
        "rows_questions": [
            {
                "id": q["id"],
                "number": q.get("question_number", f"Q{idx+1}"),
                "text": q.get("question_text", "")[:60] + "...",
                "unit": q.get("unit", 1)
            }
            for idx, q in enumerate(questions)
        ],
        "cols_topics": [
            {
                "id": t["id"],
                "name": t["topic_name"],
                "unit": t.get("unit", 1)
            }
            for t in topics
        ],
        "matrix": matrix,
        "dimensions": f"{len(questions)} × {len(topics)}",
        "row_sums": row_sums,
        "col_sums": col_sums,
        "total_ones": sum(row_sums),
        "total_zeros": (len(questions) * len(topics)) - sum(row_sums),
        "explanation": f"M_R is a binary {len(questions)} × {len(topics)} matrix. Row sums represent the number of topics addressed by each question; column sums represent the frequency of each topic across all questions."
    }

def boolean_matrix_join(m1: List[List[int]], m2: List[List[int]]) -> List[List[int]]:
    """
    M1 ∨ M2: (i,j) entry is m1[i][j] ∨ m2[i][j]
    """
    rows = len(m1)
    cols = len(m1[0]) if rows > 0 else 0
    return [[1 if (m1[r][c] == 1 or m2[r][c] == 1) else 0 for c in range(cols)] for r in range(rows)]

def boolean_matrix_meet(m1: List[List[int]], m2: List[List[int]]) -> List[List[int]]:
    """
    M1 ∧ M2: (i,j) entry is m1[i][j] ∧ m2[i][j]
    """
    rows = len(m1)
    cols = len(m1[0]) if rows > 0 else 0
    return [[1 if (m1[r][c] == 1 and m2[r][c] == 1) else 0 for c in range(cols)] for r in range(rows)]

def boolean_matrix_product(m1: List[List[int]], m2: List[List[int]]) -> List[List[int]]:
    """
    M1 ʘ M2: Boolean product for relations R1 ∘ R2
    """
    m = len(m1)
    k = len(m2)
    p = len(m2[0]) if k > 0 else 0
    res = [[0 for _ in range(p)] for _ in range(m)]
    
    for r in range(m):
        for c in range(p):
            entry = 0
            for idx in range(k):
                if m1[r][idx] == 1 and m2[idx][c] == 1:
                    entry = 1
                    break
            res[r][c] = entry
    return res

def warshall_algorithm_step_by_step(
    elements: List[str], 
    adjacency_matrix: List[List[int]]
) -> Dict[str, Any]:
    """
    Implements Warshall's Algorithm for transitive closure:
    Computes sequence W_0, W_1, ..., W_n
    where W_k[i][j] = 1 if there exists a path from v_i to v_j with intermediate vertices in {v_1...v_k}.
    Formula: W_k[i][j] = W_{k-1}[i][j] ∨ (W_{k-1}[i][k] ∧ W_{k-1}[k][j])
    """
    n = len(elements)
    # W0 is copy of initial adjacency matrix
    current_w = copy.deepcopy(adjacency_matrix)
    
    history = []
    history.append({
        "step": 0,
        "title": "W0 (Initial Relation Matrix MR)",
        "matrix": copy.deepcopy(current_w),
        "notes": "Base adjacency matrix representing direct 1-step edges."
    })
    
    for k in range(n):
        next_w = copy.deepcopy(current_w)
        added_cells = []
        
        # Rows where column k has 1
        rows_with_1 = [r for r in range(n) if current_w[r][k] == 1]
        # Cols where row k has 1
        cols_with_1 = [c for c in range(n) if current_w[k][c] == 1]
        
        for r in rows_with_1:
            for c in cols_with_1:
                if next_w[r][c] == 0:
                    next_w[r][c] = 1
                    added_cells.append({
                        "from": elements[r],
                        "to": elements[c],
                        "row": r,
                        "col": c,
                        "path_through": elements[k]
                    })
                    
        history.append({
            "step": k + 1,
            "title": f"W{k+1} (Considering intermediate vertex {elements[k]})",
            "vertex_considered": elements[k],
            "rows_with_1": rows_with_1,
            "cols_with_1": cols_with_1,
            "added_cells": added_cells,
            "matrix": copy.deepcopy(next_w),
            "notes": f"New paths found through '{elements[k]}': {len(added_cells)} edges added."
        })
        current_w = next_w
        
    return {
        "concept": "Warshall's Algorithm for Transitive Closure",
        "elements": elements,
        "total_steps": n,
        "history": history,
        "final_transitive_closure_matrix": current_w,
        "formula": "Wk[i, j] = Wk-1[i, j] ∨ (Wk-1[i, k] ∧ Wk-1[k, j])",
        "explanation": f"Warshall's algorithm iteratively computes the reachability matrix across {n} vertices in O(n³) time without matrix exponentiation."
    }
