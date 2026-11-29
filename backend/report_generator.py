"""
Academic Project Report Generator:
Produces structured academic reports in HTML and JSON format.
"""
from typing import Dict, Any

def generate_academic_report(data: Dict[str, Any]) -> str:
    """
    Generates a formal academic Course Project Report formatted for presentation and printing.
    """
    summary = data.get("summary", {})
    units = data.get("units", [])
    topics = data.get("topics", [])
    pie = data.get("inclusion_exclusion", {})
    php = data.get("pigeonhole", {})
    rel = data.get("relations", {})
    fn = data.get("functions", {})
    counting = data.get("counting", {})
    repetitions = data.get("repetitions", {})
    trends = data.get("trends", {})

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Academic Project Report - Discrete Mathematics Question Paper Analysis</title>
    <style>
        body {{
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
            margin: 40px;
            color: #1e293b;
            line-height: 1.6;
            background-color: #ffffff;
        }}
        .header {{
            text-align: center;
            border-bottom: 2px solid #0f172a;
            padding-bottom: 24px;
            margin-bottom: 30px;
        }}
        .header h1 {{
            margin: 0;
            font-size: 24px;
            letter-spacing: -0.5px;
            color: #0f172a;
            text-transform: uppercase;
        }}
        .header .sub {{
            font-size: 14px;
            color: #475569;
            margin-top: 6px;
        }}
        .meta-box {{
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            margin-bottom: 24px;
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 12px;
        }}
        .meta-item {{
            font-size: 13px;
        }}
        .meta-item strong {{
            display: block;
            color: #64748b;
            font-size: 11px;
            text-transform: uppercase;
        }}
        h2 {{
            font-size: 18px;
            color: #0f172a;
            border-left: 4px solid #2563eb;
            padding-left: 10px;
            margin-top: 28px;
            margin-bottom: 12px;
        }}
        .math-block {{
            background: #f1f5f9;
            border-left: 3px solid #3b82f6;
            padding: 12px 16px;
            border-radius: 0 6px 6px 0;
            font-family: "Courier New", Courier, monospace;
            margin: 12px 0;
            font-size: 14px;
        }}
        table {{
            width: 100%;
            border-collapse: collapse;
            margin: 14px 0;
            font-size: 13px;
        }}
        th, td {{
            border: 1px solid #cbd5e1;
            padding: 8px 12px;
            text-align: left;
        }}
        th {{
            background: #f8fafc;
            font-weight: 600;
        }}
        .badge {{
            display: inline-block;
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-weight: 600;
        }}
        .unit-1 {{ background: #eff6ff; color: #1d4ed8; }}
        .unit-2 {{ background: #ecfdf5; color: #047857; }}
        .unit-3 {{ background: #fdf2f8; color: #be185d; }}
        .viva-box {{
            background: #fffbeb;
            border: 1px solid #fde68a;
            border-radius: 6px;
            padding: 12px;
            font-size: 13px;
            margin: 12px 0;
        }}
        @media print {{
            body {{ margin: 20px; }}
            .no-print {{ display: none; }}
        }}
    </style>
</head>
<body>
    <div class="header">
        <h1>Course Project Report: Discrete Mathematical Analysis</h1>
        <div class="sub">Evaluation of Historical Question Papers via Set Theory, Relations, Functions, and Counting</div>
        <div class="sub">Subject: Discrete Mathematics (CS/IT Core Curriculum)</div>
    </div>

    <div class="meta-box">
        <div class="meta-item"><strong>Papers Evaluated</strong> {summary.get('papers_analyzed', 0)} Examination Papers</div>
        <div class="meta-item"><strong>Total Questions</strong> {summary.get('total_questions', 0)} Questions</div>
        <div class="meta-item"><strong>Total Marks</strong> {summary.get('total_marks', 0)} Marks</div>
        <div class="meta-item"><strong>Topics Profiled</strong> {summary.get('topics_identified', 0)} Distinct Topics</div>
    </div>

    <h2>1. Executive Summary &amp; Discrete Mathematical Foundations</h2>
    <p>
        This analysis system bridges theoretical Discrete Mathematics and practical curriculum evaluation.
        Rather than relying on uninterpretable statistical black boxes, every question is rigorously modeled as an element
        of mathematical sets, mapped through binary relations R ⊆ Q × T, categorized under primary functional maps f : Q → T,
        and simulated via classical combinatorics.
    </p>

    <h2>2. Unit Distribution (Cardinality of Unit Partitions)</h2>
    <p>
        The question bank Q is partitioned into disjoint subsets corresponding to Course Units:
        Q = U₁ ∪ U₂ ∪ U₃ where Uᵢ ∩ Uⱼ = ∅ for i ≠ j.
    </p>
    <table>
        <thead>
            <tr>
                <th>Unit Identifier</th>
                <th>Syllabus Scope</th>
                <th>Cardinality |Ui|</th>
                <th>Total Marks</th>
                <th>Percentage</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td><span class="badge unit-1">Unit 1</span></td>
                <td>Set Theory, Cardinality, Inclusion-Exclusion, Logic, Induction</td>
                <td>{units[0]['question_count'] if len(units) > 0 else 0}</td>
                <td>{units[0]['marks'] if len(units) > 0 else 0}</td>
                <td>{units[0]['percentage'] if len(units) > 0 else 0}%</td>
            </tr>
            <tr>
                <td><span class="badge unit-2">Unit 2</span></td>
                <td>Relations, Matrix Rep., Closures, Posets, Functions, Pigeonhole</td>
                <td>{units[1]['question_count'] if len(units) > 1 else 0}</td>
                <td>{units[1]['marks'] if len(units) > 1 else 0}</td>
                <td>{units[1]['percentage'] if len(units) > 1 else 0}%</td>
            </tr>
            <tr>
                <td><span class="badge unit-3">Unit 3</span></td>
                <td>Counting Principles, Sum &amp; Product Rules, P(n,r), C(n,r)</td>
                <td>{units[2]['question_count'] if len(units) > 2 else 0}</td>
                <td>{units[2]['marks'] if len(units) > 2 else 0}</td>
                <td>{units[2]['percentage'] if len(units) > 2 else 0}%</td>
            </tr>
        </tbody>
    </table>

    <h2>3. Principle of Inclusion and Exclusion (PIE) Demonstration</h2>
    <div class="math-block">
        Formula: |A ∪ B| = |A| + |B| − |A ∩ B|<br>
        Evaluation: {pie.get('calculation_str', '30 + 25 - 10 = 45')}
    </div>
    <p>
        {pie.get('interpretation', 'The Principle of Inclusion and Exclusion ensures that questions spanning overlapping discrete concepts are counted without multi-counting.')}
    </p>

    <h2>4. Binary Relations &amp; Zero-One Matrix Analysis</h2>
    <p>
        Let Q denote the set of questions and T denote the set of topics.
        The relation R ⊆ Q × T formalizes question-to-topic memberships.
        The zero-one matrix M_R satisfies M_R[i, j] = 1 if and only if (qᵢ, tⱼ) ∈ R.
    </p>
    <div class="math-block">
        Relation Cardinality: |R| = {rel.get('cardinality_R', 0)} pairs<br>
        Cartesian Product Size: |Q × T| = {rel.get('total_cartesian_product_size', 0)} pairs<br>
        Relation Matrix Density: {rel.get('relation_density_pct', 0)}%
    </div>

    <h2>5. Primary Function Mapping f : Q → T &amp; Invertibility</h2>
    <p>
        The mapping f : Q → T maps each question to its primary conceptual classification.
    </p>
    <ul>
        <li><strong>Injective (One-to-One):</strong> {'Yes' if fn.get('is_injective') else 'No'} - {fn.get('injective_analysis', '')}</li>
        <li><strong>Surjective (Onto):</strong> {'Yes' if fn.get('is_surjective') else 'No'} - {fn.get('surjective_analysis', '')}</li>
        <li><strong>Bijective (Invertible):</strong> {'Yes' if fn.get('is_bijective') else 'No'} - {fn.get('bijective_analysis', '')}</li>
    </ul>

    <h2>6. Pigeonhole Principle (Dirichlet's Box Principle)</h2>
    <div class="math-block">
        n = {php.get('pigeons_count_n', 0)} questions (pigeons)<br>
        m = {php.get('holes_count_m', 0)} topics (pigeonholes)<br>
        Theoretical Guarantee: ⌈n / m⌉ = {php.get('guaranteed_minimum', 0)}<br>
        Observed Max Topic Count: {php.get('actual_max_count', 0)} on topic '{php.get('actual_max_topic', 'N/A')}'
    </div>
    <div class="viva-box">
        <strong>Viva Demonstration Note:</strong> By Dirichlet's Box Theorem, distributing {php.get('pigeons_count_n', 0)} questions into {php.get('holes_count_m', 0)} topic bins guarantees at least one bin holds ≥ {php.get('guaranteed_minimum', 0)} items. Observed maximum is {php.get('actual_max_count', 0)}, validating the mathematical lower bound.
    </div>

    <h2>7. Counting Analysis &amp; Examination Generator Simulation</h2>
    <p>
        Applying the Product Rule with Combinations C(n, r) = n! / (r!(n-r)!) yields total possible examination paper blueprints.
    </p>
    <div class="math-block">
        Selection Blueprint: Choose 2 from Unit 1, 2 from Unit 2, 2 from Unit 3.<br>
        Formula: C(n₁, 2) × C(n₂, 2) × C(n₃, 2)<br>
        Theoretical Valid Question Papers = {counting.get('total_unique_papers', '10,000+')}
    </div>

    <h2>8. Recurrence and Repetition Analysis</h2>
    <p>
        Identified {repetitions.get('exact_repetitions_count', 0)} exact recurrent questions and {repetitions.get('similar_questions_count', 0)} semantically reworded questions across the 5-year longitudinal archive.
    </p>

    <h2>9. Conclusion</h2>
    <p>
        The Discrete Mathematical analysis provides unambiguous, rigorous insight into university question paper architectures.
        The framework verifies syllabus balance, highlights high-frequency core theorems, and offers students and faculty an analytical perspective on examination patterns.
    </p>
</body>
</html>
"""
    return html
