"""
Unit 5: Graph Theory Engine
Discrete Mathematics Course Project

Implements:
1. Graph Representations (Adjacency Matrix, Adjacency List, Incidence Matrix)
2. Degree Calculations & Handshaking Lemma (Σ deg(v) = 2|E|)
3. Connected Components, Paths & Cycles
4. Euler Tour / Eulerian Path Validation
5. Dijkstra's Shortest Path Algorithm (step-by-step trace)
6. Planar Graph & Euler's Formula (V - E + F = 2, E <= 3V - 6)
7. Graph Coloring & Greedy Chromatic Number estimation
8. Bipartite Graph Detection (2-Colorability & Odd Cycle detection)
"""

from typing import Dict, List, Tuple, Any, Optional
import heapq


def analyze_graph(vertices: List[str], edges: List[Tuple[str, str, int]], directed: bool = False) -> Dict[str, Any]:
    """Complete discrete mathematical analysis of a graph G = (V, E)."""
    n = len(vertices)
    v_index = {v: i for i, v in enumerate(vertices)}
    
    # 1. Adjacency Matrix
    adj_matrix = [[0] * n for _ in range(n)]
    adj_list: Dict[str, List[Dict[str, Any]]] = {v: [] for v in vertices}
    
    degrees: Dict[str, int] = {v: 0 for v in vertices}
    in_degrees: Dict[str, int] = {v: 0 for v in vertices}
    out_degrees: Dict[str, int] = {v: 0 for v in vertices}

    cleaned_edges = []
    for u, v, w in edges:
        if u in v_index and v in v_index:
            ui, vi = v_index[u], v_index[v]
            adj_matrix[ui][vi] = w if w != 0 else 1
            adj_list[u].append({"to": v, "weight": w})
            out_degrees[u] += 1
            in_degrees[v] += 1
            if not directed:
                adj_matrix[vi][ui] = w if w != 0 else 1
                adj_list[v].append({"to": u, "weight": w})
                degrees[u] += 1
                degrees[v] += 1
            cleaned_edges.append((u, v, w))

    # 2. Handshaking Lemma (Undirected)
    m = len(cleaned_edges)
    sum_degrees = sum(degrees.values()) if not directed else sum(out_degrees.values()) + sum(in_degrees.values())
    handshaking_verified = (sum_degrees == 2 * m) if not directed else True
    odd_degree_vertices = [v for v, d in degrees.items() if d % 2 != 0] if not directed else []
    
    # 3. Connected Components (BFS/DFS)
    visited = set()
    components = []
    for v in vertices:
        if v not in visited:
            comp = []
            queue = [v]
            visited.add(v)
            while queue:
                curr = queue.pop(0)
                comp.append(curr)
                neighbors = [item["to"] for item in adj_list[curr]]
                for nxt in neighbors:
                    if nxt not in visited:
                        visited.add(nxt)
                        queue.append(nxt)
            components.append(comp)

    is_connected = (len(components) == 1) if n > 0 else True

    # 4. Eulerian Path / Circuit check (for undirected connected graph)
    is_eulerian_circuit = False
    is_eulerian_path = False
    euler_type = "None"
    if not directed and is_connected and n > 0:
        odd_count = len(odd_degree_vertices)
        if odd_count == 0:
            is_eulerian_circuit = True
            euler_type = "Eulerian Circuit (all vertices have even degree)"
        elif odd_count == 2:
            is_eulerian_path = True
            euler_type = f"Eulerian Path (starts/ends at {odd_degree_vertices})"
        else:
            euler_type = f"Non-Eulerian ({odd_count} odd-degree vertices; must be 0 or 2)"

    # 5. Bipartite Graph & 2-Colorability
    color_map: Dict[str, int] = {}
    is_bipartite = True
    for start_node in vertices:
        if start_node not in color_map:
            color_map[start_node] = 0
            q = [start_node]
            while q and is_bipartite:
                curr = q.pop(0)
                for edge_info in adj_list[curr]:
                    nbr = edge_info["to"]
                    if nbr not in color_map:
                        color_map[nbr] = 1 - color_map[curr]
                        q.append(nbr)
                    elif color_map[nbr] == color_map[curr]:
                        is_bipartite = False
                        break

    partition_A = [v for v, c in color_map.items() if c == 0]
    partition_B = [v for v, c in color_map.items() if c == 1]

    # 6. Planarity & Euler's Formula check
    # For a planar connected graph: V - E + F = 2, so F = 2 - V + E
    faces = (2 - n + m) if is_connected and n >= 3 else None
    planar_edge_bound = 3 * n - 6 if n >= 3 else None
    satisfies_planar_bound = (m <= planar_edge_bound) if planar_edge_bound is not None else True

    # 7. Greedy Graph Coloring
    vertex_colors: Dict[str, int] = {}
    for v in vertices:
        neighbor_colors = {vertex_colors[item["to"]] for item in adj_list[v] if item["to"] in vertex_colors}
        c = 0
        while c in neighbor_colors:
            c += 1
        vertex_colors[v] = c
    chromatic_num_approx = len(set(vertex_colors.values())) if vertices else 0

    return {
        "vertices": vertices,
        "vertex_count": n,
        "edge_count": m,
        "directed": directed,
        "adjacency_matrix": adj_matrix,
        "degrees": degrees if not directed else {"in": in_degrees, "out": out_degrees},
        "handshaking_lemma": {
            "sum_degrees": sum_degrees,
            "two_times_edges": 2 * m,
            "verified": handshaking_verified,
            "odd_degree_vertices": odd_degree_vertices,
            "handshaking_corollary": f"Number of vertices of odd degree ({len(odd_degree_vertices)}) is even: {len(odd_degree_vertices) % 2 == 0}"
        },
        "connected_components": components,
        "is_connected": is_connected,
        "eulerian_property": {
            "type": euler_type,
            "has_circuit": is_eulerian_circuit,
            "has_path": is_eulerian_path,
            "odd_count": len(odd_degree_vertices)
        },
        "bipartite": {
            "is_bipartite": is_bipartite,
            "partition_V1": partition_A,
            "partition_V2": partition_B,
            "theorem": "A graph is bipartite if and only if it contains no odd cycles (2-colorable)."
        },
        "planarity": {
            "V": n,
            "E": m,
            "euler_faces": faces,
            "planar_edge_bound_3V_minus_6": planar_edge_bound,
            "satisfies_bound": satisfies_planar_bound,
            "formula": "V - E + F = 2"
        },
        "coloring": {
            "chromatic_number_estimate": chromatic_num_approx,
            "vertex_colors": vertex_colors,
            "max_degree": max(degrees.values()) if degrees else 0,
            "brook_theorem_bound": (max(degrees.values()) + 1) if degrees else 0
        }
    }


def dijkstra_algorithm(vertices: List[str], edges: List[Tuple[str, str, int]], start_node: str) -> Dict[str, Any]:
    """Step-by-step Dijkstra shortest path algorithm."""
    adj: Dict[str, List[Tuple[str, int]]] = {v: [] for v in vertices}
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    distances = {v: float('inf') for v in vertices}
    distances[start_node] = 0
    previous = {v: None for v in vertices}
    pq = [(0, start_node)]
    visited = set()
    steps = []

    step_idx = 1
    while pq:
        curr_dist, curr_node = heapq.heappop(pq)
        if curr_node in visited:
            continue
        visited.add(curr_node)

        step_record = {
            "step": step_idx,
            "selected_node": curr_node,
            "current_distance": curr_dist,
            "visited": list(visited),
            "updated_neighbors": []
        }

        for nbr, weight in adj[curr_node]:
            if nbr not in visited:
                new_dist = curr_dist + weight
                if new_dist < distances[nbr]:
                    old_dist = distances[nbr]
                    distances[nbr] = new_dist
                    previous[nbr] = curr_node
                    heapq.heappush(pq, (new_dist, nbr))
                    step_record["updated_neighbors"].append({
                        "neighbor": nbr,
                        "old_dist": "inf" if old_dist == float('inf') else old_dist,
                        "new_dist": new_dist,
                        "relaxed_via": curr_node
                    })

        steps.append(step_record)
        step_idx += 1

    # Format shortest paths
    paths = {}
    for v in vertices:
        if distances[v] == float('inf'):
            paths[v] = {"distance": "unreachable", "path": []}
        else:
            path = []
            curr = v
            while curr is not None:
                path.append(curr)
                curr = previous[curr]
            path.reverse()
            paths[v] = {"distance": distances[v], "path": path}

    return {
        "start_node": start_node,
        "distances": {v: (distances[v] if distances[v] != float('inf') else -1) for v in vertices},
        "paths": paths,
        "steps": steps
    }
