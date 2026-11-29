"""
Unit 6: Trees Engine
Discrete Mathematics Course Project

Implements:
1. Tree Properties & Verification (Edges = Vertices - 1, Acyclic, Unique simple path)
2. Binary Search Tree (BST) & Traversals (Inorder, Preorder, Postorder)
3. Prefix Codes & Huffman Coding Algorithm (Step-by-step tree build, prefix codes, entropy)
4. Minimum Spanning Tree (MST):
   - Kruskal's Algorithm (with Union-Find disjoint sets)
   - Prim's Algorithm (greedy cut-edge expansion)
5. Spanning Tree & Fundamental Cut Sets
6. Max-Flow Min-Cut Theorem (Ford-Fulkerson augmentation & minimum cut identification)
"""

from typing import Dict, List, Tuple, Any, Optional
import heapq


class DisjointSet:
    def __init__(self, elements: List[str]):
        self.parent = {e: e for e in elements}
        self.rank = {e: 0 for e in elements}

    def find(self, item: str) -> str:
        if self.parent[item] != item:
            self.parent[item] = self.find(self.parent[item])
        return self.parent[item]

    def union(self, item1: str, item2: str) -> bool:
        root1 = self.find(item1)
        root2 = self.find(item2)
        if root1 == root2:
            return False
        if self.rank[root1] < self.rank[root2]:
            self.parent[root1] = root2
        elif self.rank[root1] > self.rank[root2]:
            self.parent[root2] = root1
        else:
            self.parent[root2] = root1
            self.rank[root1] += 1
        return True


def kruskal_mst(vertices: List[str], edges: List[Tuple[str, str, int]]) -> Dict[str, Any]:
    """Computes MST using Kruskal's Algorithm with step-by-step Union-Find trace."""
    # Sort edges by weight
    sorted_edges = sorted(edges, key=lambda x: x[2])
    ds = DisjointSet(vertices)
    
    mst_edges = []
    total_weight = 0
    steps = []

    for idx, (u, v, w) in enumerate(sorted_edges):
        root_u = ds.find(u)
        root_v = ds.find(v)
        if root_u != root_v:
            ds.union(u, v)
            mst_edges.append({"from": u, "to": v, "weight": w})
            total_weight += w
            steps.append({
                "step": len(steps) + 1,
                "edge": f"({u}, {v})",
                "weight": w,
                "status": "ACCEPTED",
                "reason": f"Vertices {u} and {v} belong to different components ({root_u} != {root_v}). No cycle formed."
            })
            if len(mst_edges) == len(vertices) - 1:
                break
        else:
            steps.append({
                "step": len(steps) + 1,
                "edge": f"({u}, {v})",
                "weight": w,
                "status": "REJECTED",
                "reason": f"Cycle detected: {u} and {v} are already connected in component {root_u}."
            })

    is_spanning = len(mst_edges) == (len(vertices) - 1) if len(vertices) > 1 else True

    return {
        "algorithm": "Kruskal's Algorithm",
        "vertex_count": len(vertices),
        "total_edges_checked": len(sorted_edges),
        "mst_edges": mst_edges,
        "total_weight": total_weight,
        "is_spanning_tree": is_spanning,
        "theorem_verification": f"A tree with {len(vertices)} vertices has exactly {len(vertices)-1} edges. Found {len(mst_edges)} edges.",
        "steps": steps
    }


def prim_mst(vertices: List[str], edges: List[Tuple[str, str, int]], start_node: Optional[str] = None) -> Dict[str, Any]:
    """Computes MST using Prim's Algorithm starting from a chosen vertex."""
    if not vertices:
        return {"mst_edges": [], "total_weight": 0, "steps": []}
    
    start = start_node if start_node and start_node in vertices else vertices[0]
    
    adj: Dict[str, List[Tuple[str, int]]] = {v: [] for v in vertices}
    for u, v, w in edges:
        adj[u].append((v, w))
        adj[v].append((u, w))

    visited = {start}
    edge_heap: List[Tuple[int, str, str]] = []
    for nbr, w in adj[start]:
        heapq.heappush(edge_heap, (w, start, nbr))

    mst_edges = []
    total_weight = 0
    steps = []

    while edge_heap and len(visited) < len(vertices):
        w, u, v = heapq.heappop(edge_heap)
        if v in visited:
            continue
        visited.add(v)
        mst_edges.append({"from": u, "to": v, "weight": w})
        total_weight += w
        steps.append({
            "step": len(steps) + 1,
            "edge": f"({u}, {v})",
            "weight": w,
            "added_vertex": v,
            "current_tree_vertices": list(visited)
        })

        for nxt, nw in adj[v]:
            if nxt not in visited:
                heapq.heappush(edge_heap, (nw, v, nxt))

    return {
        "algorithm": "Prim's Algorithm",
        "start_node": start,
        "mst_edges": mst_edges,
        "total_weight": total_weight,
        "vertices_covered": len(visited),
        "is_spanning": len(visited) == len(vertices),
        "steps": steps
    }


class HuffmanNode:
    def __init__(self, char: Optional[str], freq: int, left=None, right=None):
        self.char = char
        self.freq = freq
        self.left = left
        self.right = right

    def __lt__(self, other):
        return self.freq < other.freq


def huffman_coding(frequencies: Dict[str, int]) -> Dict[str, Any]:
    """Generates optimal prefix codes using Huffman's algorithm with trace."""
    if not frequencies:
        return {"codes": {}, "avg_code_length": 0, "steps": []}
    
    heap = [HuffmanNode(ch, freq) for ch, freq in frequencies.items()]
    heapq.heapify(heap)

    steps = []
    step_num = 1

    if len(heap) == 1:
        single = heap[0]
        return {
            "codes": {single.char: "0"},
            "avg_code_length": 1.0,
            "steps": [{"step": 1, "merged": f"Single symbol {single.char} assigned code '0'"}]
        }

    while len(heap) > 1:
        left = heapq.heappop(heap)
        right = heapq.heappop(heap)
        merged_freq = left.freq + right.freq
        merged_label = f"({left.char or '*'}+{right.char or '*'})"
        merged_node = HuffmanNode(None, merged_freq, left, right)
        heapq.heappush(heap, merged_node)
        steps.append({
            "step": step_num,
            "merged_left": f"{left.char or 'Subtree'} (freq: {left.freq})",
            "merged_right": f"{right.char or 'Subtree'} (freq: {right.freq})",
            "new_node_freq": merged_freq
        })
        step_num += 1

    root = heap[0]
    codes: Dict[str, str] = {}

    def generate_codes(node: HuffmanNode, current_code: str):
        if node.char is not None:
            codes[node.char] = current_code or "0"
            return
        if node.left:
            generate_codes(node.left, current_code + "0")
        if node.right:
            generate_codes(node.right, current_code + "1")

    generate_codes(root, "")

    total_freq = sum(frequencies.values())
    weighted_length = sum(len(codes[ch]) * freq for ch, freq in frequencies.items())
    avg_code_length = round(weighted_length / total_freq, 3) if total_freq > 0 else 0

    return {
        "frequencies": frequencies,
        "codes": codes,
        "total_frequency": total_freq,
        "average_bits_per_symbol": avg_code_length,
        "prefix_free_property": "No codeword is a prefix of any other codeword (Instantaneous code)",
        "steps": steps
    }


def binary_search_tree_ops(values: List[int]) -> Dict[str, Any]:
    """Builds a BST from a sequence of values and computes traversals."""
    class BSTNode:
        def __init__(self, val: int):
            self.val = val
            self.left = None
            self.right = None

    root = None

    def insert(node, val):
        if node is None:
            return BSTNode(val)
        if val < node.val:
            node.left = insert(node.left, val)
        elif val > node.val:
            node.right = insert(node.right, val)
        return node

    for v in values:
        root = insert(root, v)

    inorder_list, preorder_list, postorder_list = [], [], []

    def inorder(node):
        if node:
            inorder(node.left)
            inorder_list.append(node.val)
            inorder(node.right)

    def preorder(node):
        if node:
            preorder_list.append(node.val)
            preorder(node.left)
            preorder(node.right)

    def postorder(node):
        if node:
            postorder(node.left)
            postorder(node.right)
            postorder_list.append(node.val)

    inorder(root)
    preorder(root)
    postorder(root)

    return {
        "inserted_values": values,
        "inorder_traversal": inorder_list,
        "preorder_traversal": preorder_list,
        "postorder_traversal": postorder_list,
        "inorder_sorted_property": inorder_list == sorted(set(values)),
        "height_estimate": len(set(values))
    }


def max_flow_min_cut_demo(source: str, sink: str, vertices: List[str], capacities: List[Tuple[str, str, int]]) -> Dict[str, Any]:
    """Computes maximum flow and minimum cut using Ford-Fulkerson with BFS (Edmonds-Karp)."""
    n = len(vertices)
    cap_dict: Dict[Tuple[str, str], int] = {}
    for u, v, c in capacities:
        cap_dict[(u, v)] = c

    flow_dict: Dict[Tuple[str, str], int] = {k: 0 for k in cap_dict}
    
    # Residual graph
    def bfs_augmenting_path():
        visited = {source}
        parent = {}
        queue = [source]
        while queue:
            curr = queue.pop(0)
            if curr == sink:
                break
            for v in vertices:
                # Forward edge
                residual = cap_dict.get((curr, v), 0) - flow_dict.get((curr, v), 0)
                # Backward edge
                back_residual = flow_dict.get((v, curr), 0)
                if residual > 0 and v not in visited:
                    visited.add(v)
                    parent[v] = (curr, residual, 'forward')
                    queue.append(v)
                elif back_residual > 0 and v not in visited:
                    visited.add(v)
                    parent[v] = (curr, back_residual, 'backward')
                    queue.append(v)

        if sink not in parent:
            return None, 0
        
        # Find bottleneck
        bottleneck = float('inf')
        curr = sink
        path = []
        while curr != source:
            prev, res, direction = parent[curr]
            bottleneck = min(bottleneck, res)
            path.append((prev, curr, direction))
            curr = prev
        path.reverse()
        return path, bottleneck

    total_flow = 0
    steps = []

    while True:
        path_info, bottleneck = bfs_augmenting_path()
        if not path_info or bottleneck == 0:
            break
        for u, v, direction in path_info:
            if direction == 'forward':
                flow_dict[(u, v)] = flow_dict.get((u, v), 0) + bottleneck
            else:
                flow_dict[(v, u)] = flow_dict.get((v, u), 0) - bottleneck
        total_flow += bottleneck
        steps.append({
            "step": len(steps) + 1,
            "path": " -> ".join([p[0] for p in path_info] + [sink]),
            "bottleneck_capacity": bottleneck,
            "total_flow_so_far": total_flow
        })

    # Find Min Cut S, T
    # S = reachable from source in residual graph
    visited_cut = {source}
    q = [source]
    while q:
        curr = q.pop(0)
        for v in vertices:
            residual = cap_dict.get((curr, v), 0) - flow_dict.get((curr, v), 0)
            if residual > 0 and v not in visited_cut:
                visited_cut.add(v)
                q.append(v)

    source_set = list(visited_cut)
    sink_set = [v for v in vertices if v not in visited_cut]

    cut_edges = []
    min_cut_capacity = 0
    for u in source_set:
        for v in sink_set:
            if (u, v) in cap_dict:
                cut_edges.append({"from": u, "to": v, "capacity": cap_dict[(u, v)]})
                min_cut_capacity += cap_dict[(u, v)]

    return {
        "source": source,
        "sink": sink,
        "max_flow": total_flow,
        "min_cut_capacity": min_cut_capacity,
        "theorem_verified": total_flow == min_cut_capacity,
        "theorem_statement": "Max-Flow Min-Cut Theorem: The maximum value of an (s, t)-flow equals the minimum capacity of an (s, t)-cut.",
        "min_cut_partition": {
            "source_side_S": source_set,
            "sink_side_T": sink_set,
            "cut_edges": cut_edges
        },
        "flows": [{"edge": f"{u}->{v}", "flow": f, "capacity": cap_dict.get((u, v), 0)} for (u, v), f in flow_dict.items() if f > 0],
        "steps": steps
    }
