import os
import uuid
from typing import List, Optional
from fastapi import FastAPI, Depends, HTTPException, UploadFile, File, Form, Query, Response
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from collections import defaultdict

from database import engine, Base, get_db
import models
import schemas
from classifier import classify_question_text, TOPIC_CATALOG
from extractor import extract_text_from_pdf, parse_questions_from_text
from similarity import compute_question_similarities
from seed_data import generate_seed_dataset
from report_generator import generate_academic_report

from dm_engine.sets import (
    calculate_union, calculate_intersection, calculate_difference, 
    calculate_symmetric_difference, calculate_power_set
)
from dm_engine.cardinality import calculate_cardinality, compare_cardinalities
from dm_engine.inclusion_exclusion import (
    calculate_inclusion_exclusion_2sets, calculate_inclusion_exclusion_3sets
)
from dm_engine.relations import build_question_topic_relation, analyze_endorelation_properties
from dm_engine.relation_matrix import build_relation_matrix, warshall_algorithm_step_by_step
from dm_engine.functions import analyze_question_topic_function
from dm_engine.pigeonhole import analyze_pigeonhole_principle
from dm_engine.counting import sum_rule, product_rule, question_paper_selection_simulator
from dm_engine.permutations import (
    permutation, permutation_with_repetition, permutation_indistinguishable, circular_permutation
)
from dm_engine.combinations import combination, combination_with_repetition
from dm_engine.repetition import analyze_repetitions_and_similarity
from dm_engine.trends import analyze_historical_trends
from dm_engine.modular_arithmetic import (
    division_algorithm, prime_factorization, euclid_gcd_steps,
    extended_euclid, modular_inverse, euler_phi, fermat_little_theorem,
    chinese_remainder_theorem
)
from dm_engine.graph_theory import analyze_graph, dijkstra_algorithm
from dm_engine.trees import (
    kruskal_mst, prim_mst, huffman_coding, binary_search_tree_ops,
    max_flow_min_cut_demo
)

# Initialize Database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Question Paper Analysis System Using Discrete Mathematical Concepts",
    description="Discrete Mathematics Course Project Analytics API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Helper to automatically seed if DB is empty
def ensure_seed_data(db: Session):
    paper_count = db.query(models.Paper).count()
    if paper_count == 0:
        seed_demo_data(db)

def seed_demo_data(db: Session):
    # Clear existing
    db.query(models.SimilarQuestion).delete()
    db.query(models.Question).delete()
    db.query(models.Paper).delete()
    db.query(models.Topic).delete()
    db.commit()

    papers, topics, questions, links = generate_seed_dataset()

    for p in papers:
        db.add(models.Paper(**p))
    db.commit()

    topic_obj_map = {}
    for t in topics:
        t_obj = models.Topic(id=t["id"], topic_name=t["topic_name"], unit=t["unit"])
        db.add(t_obj)
        topic_obj_map[t["id"]] = t_obj
    db.commit()

    q_obj_map = {}
    for q in questions:
        q_obj = models.Question(
            id=q["id"],
            paper_id=q["paper_id"],
            question_number=q["question_number"],
            question_text=q["question_text"],
            marks=q["marks"],
            unit=q["unit"],
            primary_topic=q["primary_topic"],
            subtopics=q["subtopics"],
            difficulty=q["difficulty"],
            question_type=q["question_type"]
        )
        db.add(q_obj)
        q_obj_map[q["id"]] = q_obj
    db.commit()

    # Link question_topics
    seen_links = set()
    for q_id, t_id in links:
        if (q_id, t_id) not in seen_links:
            seen_links.add((q_id, t_id))
            if q_id in q_obj_map and t_id in topic_obj_map:
                if topic_obj_map[t_id] not in q_obj_map[q_id].topics:
                    q_obj_map[q_id].topics.append(topic_obj_map[t_id])
    db.commit()

    # Compute similar questions using TF-IDF supporting engine
    q_dicts = [
        {
            "id": q["id"],
            "question_text": q["question_text"],
            "question_number": q["question_number"],
            "year": q["year"],
            "unit": q["unit"],
            "primary_topic": q["primary_topic"]
        }
        for q in questions
    ]
    sim_pairs = compute_question_similarities(q_dicts, threshold=0.70)
    for sp in sim_pairs:
        sim_entry = models.SimilarQuestion(
            question_id=sp["question_id"],
            similar_question_id=sp["similar_question_id"],
            similarity_score=sp["similarity_score"] / 100.0,
            similarity_type=sp["similarity_type"]
        )
        db.add(sim_entry)
    db.commit()

    # Log run
    run = models.AnalysisRun(paper_count=len(papers), question_count=len(questions))
    db.add(run)
    db.commit()


# ==========================================
# 1. CORE DEMO & SEED ENDPOINTS
# ==========================================

@app.post("/api/seed-demo")
def trigger_seed_demo(db: Session = Depends(get_db)):
    """Populates realistic demo dataset of 5 papers (2022-2026) and 125 questions."""
    seed_demo_data(db)
    return {"status": "success", "message": "Loaded 5 papers and 125 Discrete Mathematics questions."}

@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": "Question Paper Analysis System Using Discrete Mathematical Concepts"}


# ==========================================
# 2. PAPERS ENDPOINTS
# ==========================================

@app.get("/api/papers")
def get_papers(db: Session = Depends(get_db)):
    ensure_seed_data(db)
    papers = db.query(models.Paper).order_by(models.Paper.year.desc()).all()
    res = []
    for p in papers:
        res.append({
            "id": p.id,
            "year": p.year,
            "semester": p.semester,
            "exam_type": p.exam_type,
            "subject": p.subject,
            "total_marks": p.total_marks,
            "file_name": p.file_name,
            "question_count": len(p.questions),
            "created_at": p.created_at
        })
    return res

@app.get("/api/papers/{paper_id}")
def get_paper_detail(paper_id: str, db: Session = Depends(get_db)):
    paper = db.query(models.Paper).filter(models.Paper.id == paper_id).first()
    if not paper:
        raise HTTPException(status_code=404, detail="Paper not found")
    return {
        "id": paper.id,
        "year": paper.year,
        "semester": paper.semester,
        "exam_type": paper.exam_type,
        "subject": paper.subject,
        "total_marks": paper.total_marks,
        "file_name": paper.file_name,
        "questions": [
            {
                "id": q.id,
                "question_number": q.question_number,
                "question_text": q.question_text,
                "marks": q.marks,
                "unit": q.unit,
                "primary_topic": q.primary_topic,
                "subtopics": q.subtopics,
                "difficulty": q.difficulty,
                "question_type": q.question_type
            }
            for q in paper.questions
        ]
    }

@app.post("/api/papers/upload")
async def upload_paper(
    file: UploadFile = File(...),
    year: int = Form(...),
    semester: str = Form("Semester 3"),
    exam_type: str = Form("End Semester Examination"),
    subject: str = Form("Discrete Mathematics"),
    total_marks: int = Form(100),
    db: Session = Depends(get_db)
):
    """
    Accepts PDF or text files, extracts questions via PyMuPDF/Regex,
    classifies into Unit 1/2/3 and saves to SQLite.
    """
    content = await file.read()
    filename = file.filename or "paper.pdf"
    
    extracted_text = ""
    if filename.lower().endswith(".pdf"):
        try:
            extracted_text = extract_text_from_pdf(content)
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"PDF extraction error: {str(e)}")
    else:
        # TXT or plaintext fallback
        try:
            extracted_text = content.decode("utf-8", errors="ignore")
        except Exception as e:
            raise HTTPException(status_code=400, detail=f"Text decoding error: {str(e)}")

    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="Uploaded file is empty or unreadable.")

    parsed_questions = parse_questions_from_text(extracted_text, default_marks=5)
    if not parsed_questions:
        raise HTTPException(status_code=400, detail="No questions detected in the uploaded document.")

    paper_id = f"paper-{uuid.uuid4().hex[:8]}"
    paper = models.Paper(
        id=paper_id,
        year=year,
        semester=semester,
        exam_type=exam_type,
        subject=subject,
        total_marks=total_marks,
        file_name=filename
    )
    db.add(paper)
    db.commit()

    # Query or populate topics
    topic_map = {t.topic_name: t for t in db.query(models.Topic).all()}

    saved_questions = []
    for q_data in parsed_questions:
        q_obj = models.Question(
            id=q_data["id"],
            paper_id=paper_id,
            question_number=q_data["question_number"],
            question_text=q_data["question_text"],
            marks=q_data["marks"],
            unit=q_data["unit"],
            primary_topic=q_data["primary_topic"],
            subtopics=q_data["subtopics"],
            difficulty=q_data["difficulty"],
            question_type=q_data["question_type"]
        )
        db.add(q_obj)

        # Link primary topic
        if q_data["primary_topic"] in topic_map:
            q_obj.topics.append(topic_map[q_data["primary_topic"]])

        saved_questions.append(q_obj)

    db.commit()

    return {
        "status": "success",
        "message": f"{len(saved_questions)} questions extracted from paper for year {year}.",
        "paper_id": paper_id,
        "questions_extracted": len(saved_questions)
    }


# ==========================================
# 3. QUESTIONS ENDPOINTS
# ==========================================

@app.get("/api/questions")
def get_questions(
    year: Optional[int] = None,
    unit: Optional[int] = None,
    topic: Optional[str] = None,
    difficulty: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db)
):
    ensure_seed_data(db)
    query = db.query(models.Question).join(models.Paper)

    if year:
        query = query.filter(models.Paper.year == year)
    if unit:
        query = query.filter(models.Question.unit == unit)
    if topic:
        query = query.filter(models.Question.primary_topic == topic)
    if difficulty:
        query = query.filter(models.Question.difficulty == difficulty)
    if search:
        query = query.filter(models.Question.question_text.ilike(f"%{search}%"))

    questions = query.order_by(models.Paper.year.desc(), models.Question.question_number).all()

    res = []
    for q in questions:
        res.append({
            "id": q.id,
            "paper_id": q.paper_id,
            "year": q.paper.year,
            "semester": q.paper.semester,
            "question_number": q.question_number,
            "question_text": q.question_text,
            "marks": q.marks,
            "unit": q.unit,
            "primary_topic": q.primary_topic,
            "subtopics": q.subtopics,
            "difficulty": q.difficulty,
            "question_type": q.question_type,
            "topics": [{"id": t.id, "topic_name": t.topic_name, "unit": t.unit} for t in q.topics]
        })
    return res

@app.get("/api/questions/{question_id}")
def get_question_detail(question_id: str, db: Session = Depends(get_db)):
    q = db.query(models.Question).filter(models.Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")

    # Find similar questions
    similar_records = db.query(models.SimilarQuestion).filter(
        (models.SimilarQuestion.question_id == question_id) |
        (models.SimilarQuestion.similar_question_id == question_id)
    ).all()

    similar_items = []
    for s in similar_records:
        target_id = s.similar_question_id if s.question_id == question_id else s.question_id
        target_q = db.query(models.Question).filter(models.Question.id == target_id).first()
        if target_q:
            similar_items.append({
                "id": target_q.id,
                "question_number": target_q.question_number,
                "question_text": target_q.question_text,
                "year": target_q.paper.year,
                "unit": target_q.unit,
                "primary_topic": target_q.primary_topic,
                "similarity_score": round(s.similarity_score * 100, 1),
                "similarity_type": s.similarity_type
            })

    # Find sets containing this question
    unit_set = f"U{q.unit} (Unit {q.unit} Questions)"
    topic_set = f"S_{q.primary_topic.replace(' ', '_').lower()}"

    return {
        "id": q.id,
        "paper_id": q.paper_id,
        "year": q.paper.year,
        "semester": q.paper.semester,
        "question_number": q.question_number,
        "question_text": q.question_text,
        "marks": q.marks,
        "unit": q.unit,
        "primary_topic": q.primary_topic,
        "subtopics": q.subtopics,
        "difficulty": q.difficulty,
        "question_type": q.question_type,
        "topics": [{"id": t.id, "topic_name": t.topic_name, "unit": t.unit} for t in q.topics],
        "set_memberships": [
            {"set_symbol": "Q", "set_name": "Universal Question Set", "is_member": True},
            {"set_symbol": f"U{q.unit}", "set_name": unit_set, "is_member": True},
            {"set_symbol": topic_set, "set_name": f"Questions of topic '{q.primary_topic}'", "is_member": True}
        ],
        "similar_questions": similar_items
    }

@app.put("/api/questions/{question_id}")
def update_question(question_id: str, update_data: schemas.QuestionUpdate, db: Session = Depends(get_db)):
    """Allows manual editing of extracted question text, marks, unit, topic."""
    q = db.query(models.Question).filter(models.Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")

    if update_data.question_text is not None:
        q.question_text = update_data.question_text
    if update_data.question_number is not None:
        q.question_number = update_data.question_number
    if update_data.marks is not None:
        q.marks = update_data.marks
    if update_data.unit is not None:
        q.unit = update_data.unit
    if update_data.primary_topic is not None:
        q.primary_topic = update_data.primary_topic
    if update_data.subtopics is not None:
        q.subtopics = update_data.subtopics
    if update_data.difficulty is not None:
        q.difficulty = update_data.difficulty
    if update_data.question_type is not None:
        q.question_type = update_data.question_type

    db.commit()
    return {"status": "success", "message": "Question updated successfully"}

@app.post("/api/questions/{question_id}/classify")
def reclassify_question(question_id: str, db: Session = Depends(get_db)):
    q = db.query(models.Question).filter(models.Question.id == question_id).first()
    if not q:
        raise HTTPException(status_code=404, detail="Question not found")

    res = classify_question_text(q.question_text)
    q.unit = res["unit"]
    q.primary_topic = res["primary_topic"]
    q.subtopics = ", ".join(res["subtopics"])
    db.commit()
    return res


# ==========================================
# 4. DM ANALYSIS ENDPOINTS (SET THEORY, RELATIONS, FUNCTIONS, COUNTING, TRENDS)
# ==========================================

@app.get("/api/analysis/summary")
def get_analysis_summary(db: Session = Depends(get_db)):
    ensure_seed_data(db)
    papers = db.query(models.Paper).all()
    questions = db.query(models.Question).all()
    topics = db.query(models.Topic).all()
    sim_count = db.query(models.SimilarQuestion).count()

    total_marks = sum(q.marks for q in questions)
    distinct_topics = len(set(q.primary_topic for q in questions if q.primary_topic))

    return {
        "papers_analyzed": len(papers),
        "total_questions": len(questions),
        "total_marks": total_marks,
        "topics_identified": distinct_topics,
        "repeated_questions": sim_count,
        "years": sorted(list({p.year for p in papers}))
    }

@app.get("/api/analysis/units")
def get_unit_distribution(db: Session = Depends(get_db)):
    ensure_seed_data(db)
    questions = db.query(models.Question).all()
    total_q = len(questions) or 1
    total_m = sum(q.marks for q in questions) or 1

    unit_counts = defaultdict(lambda: {"questions": 0, "marks": 0})
    for q in questions:
        unit_counts[q.unit]["questions"] += 1
        unit_counts[q.unit]["marks"] += q.marks

    labels = {
        1: "Unit 1: Set Theory & Logic",
        2: "Unit 2: Relations & Functions",
        3: "Unit 3: Counting Principles",
        4: "Unit 4: Modular Arithmetic",
        5: "Unit 5: Graph Theory",
        6: "Unit 6: Trees"
    }

    res = []
    for u in [1, 2, 3, 4, 5, 6]:
        q_cnt = unit_counts[u]["questions"]
        m_cnt = unit_counts[u]["marks"]
        res.append({
            "unit": u,
            "name": f"Unit {u}",
            "description": labels.get(u, f"Unit {u}"),
            "question_count": q_cnt,
            "marks": m_cnt,
            "percentage": round((m_cnt / total_m) * 100, 1) if total_m > 0 else 0,
            "question_percentage": round((q_cnt / total_q) * 100, 1) if total_q > 0 else 0
        })
    return res

@app.get("/api/analysis/topics")
def get_topic_frequency(db: Session = Depends(get_db)):
    ensure_seed_data(db)
    questions = db.query(models.Question).all()
    topic_counts = defaultdict(int)
    topic_marks = defaultdict(int)
    topic_unit = {}

    for q in questions:
        t = q.primary_topic or "General"
        topic_counts[t] += 1
        topic_marks[t] += q.marks
        topic_unit[t] = q.unit

    sorted_topics = sorted(topic_counts.items(), key=lambda x: x[1], reverse=True)
    res = []
    for t_name, cnt in sorted_topics:
        res.append({
            "topic": t_name,
            "count": cnt,
            "marks": topic_marks[t_name],
            "unit": topic_unit.get(t_name, 1)
        })
    return res

@app.get("/api/analysis/sets")
def get_set_analysis(
    topic_a: str = Query("Sets"), 
    topic_b: str = Query("Propositional Logic"),
    db: Session = Depends(get_db)
):
    """
    Computes Set operations (Union, Intersection, Difference, Symmetric Difference)
    between two topic question sets.
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).join(models.Paper).all()

    # Collect questions for topic_a and topic_b
    set_a_questions = [q for q in questions if q.primary_topic == topic_a or topic_a in (q.subtopics or "")]
    set_b_questions = [q for q in questions if q.primary_topic == topic_b or topic_b in (q.subtopics or "")]

    set_a_ids = {q.id for q in set_a_questions}
    set_b_ids = {q.id for q in set_b_questions}

    union_data = calculate_union(set_a_ids, set_b_ids)
    inter_data = calculate_intersection(set_a_ids, set_b_ids)
    diff_ab = calculate_difference(set_a_ids, set_b_ids)
    diff_ba = calculate_difference(set_b_ids, set_a_ids)
    symm_diff = calculate_symmetric_difference(set_a_ids, set_b_ids)

    pie_data = calculate_inclusion_exclusion_2sets(topic_a, set_a_ids, topic_b, set_b_ids)

    # Question text lookup map
    q_lookup = {q.id: {"id": q.id, "number": q.question_number, "text": q.question_text[:80] + "...", "year": q.paper.year} for q in questions}

    return {
        "set_a_name": topic_a,
        "set_b_name": topic_b,
        "cardinality_A": len(set_a_ids),
        "cardinality_B": len(set_b_ids),
        "set_a_elements": [q_lookup[qid] for qid in sorted(list(set_a_ids)) if qid in q_lookup],
        "set_b_elements": [q_lookup[qid] for qid in sorted(list(set_b_ids)) if qid in q_lookup],
        "union": union_data,
        "intersection": inter_data,
        "intersection_elements": [q_lookup[qid] for qid in inter_data["elements"] if qid in q_lookup],
        "difference_A_minus_B": diff_ab,
        "difference_B_minus_A": diff_ba,
        "symmetric_difference": symm_diff,
        "inclusion_exclusion": pie_data,
        "power_set_sample_A": calculate_power_set(sorted(list(set_a_ids)), max_limit=4)
    }

@app.get("/api/analysis/inclusion-exclusion")
def get_pie_analysis(
    topic_a: str = Query("Sets"),
    topic_b: str = Query("Propositional Logic"),
    topic_c: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    ensure_seed_data(db)
    questions = db.query(models.Question).all()

    def get_ids(topic):
        return {q.id for q in questions if q.primary_topic == topic or topic in (q.subtopics or "")}

    ids_a = get_ids(topic_a)
    ids_b = get_ids(topic_b)

    if topic_c:
        ids_c = get_ids(topic_c)
        return calculate_inclusion_exclusion_3sets(topic_a, ids_a, topic_b, ids_b, topic_c, ids_c)
    else:
        return calculate_inclusion_exclusion_2sets(topic_a, ids_a, topic_b, ids_b)

@app.get("/api/analysis/relations")
def get_relations_analysis(db: Session = Depends(get_db)):
    """
    R ⊆ Q × T Question-Topic Binary Relation Analysis
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).all()
    topics = db.query(models.Topic).all()

    all_q_ids = [q.id for q in questions]
    all_t_names = [t.topic_name for t in topics]

    pairs = []
    for q in questions:
        for t in q.topics:
            pairs.append((q.id, t.topic_name))
        if q.primary_topic and (q.id, q.primary_topic) not in pairs:
            pairs.append((q.id, q.primary_topic))

    rel_info = build_question_topic_relation(pairs, all_q_ids, all_t_names)
    return rel_info

@app.get("/api/analysis/relation-matrix")
def get_relation_matrix(
    unit: Optional[int] = None,
    limit_questions: int = 25,
    db: Session = Depends(get_db)
):
    """
    Constructs zero-one relation matrix M_R with optional Unit filtering.
    """
    ensure_seed_data(db)
    q_query = db.query(models.Question)
    t_query = db.query(models.Topic)

    if unit:
        q_query = q_query.filter(models.Question.unit == unit)
        t_query = t_query.filter(models.Topic.unit == unit)

    questions = q_query.limit(limit_questions).all()
    topics = t_query.all()

    q_dicts = [{"id": q.id, "question_number": q.question_number, "question_text": q.question_text, "unit": q.unit} for q in questions]
    t_dicts = [{"id": t.id, "topic_name": t.topic_name, "unit": t.unit} for t in topics]

    pairs = []
    for q in questions:
        for t in q.topics:
            pairs.append((q.id, t.topic_name))
        if q.primary_topic:
            pairs.append((q.id, q.primary_topic))

    matrix_res = build_relation_matrix(q_dicts, t_dicts, pairs)
    return matrix_res

@app.get("/api/analysis/warshall-demo")
def get_warshall_demo():
    """
    Returns step-by-step Warshall Algorithm demonstration on standard textbook relation
    matching the course slides.
    """
    nodes = ["1", "2", "3", "4"]
    # R = {(1,2), (2,1), (2,3), (3,4), (4,1)}
    adj = [
        [0, 1, 0, 0],
        [1, 0, 1, 0],
        [0, 0, 0, 1],
        [1, 0, 0, 0]
    ]
    return warshall_algorithm_step_by_step(nodes, adj)

@app.get("/api/analysis/functions")
def get_functions_analysis(db: Session = Depends(get_db)):
    """
    Function mapping f : Q → T where each question maps to its primary topic.
    Injective, Surjective, Bijective evaluations.
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).all()
    topics = db.query(models.Topic).all()

    q_dicts = [
        {
            "id": q.id,
            "question_number": q.question_number,
            "primary_topic": q.primary_topic,
            "topics": [t.topic_name for t in q.topics]
        }
        for q in questions
    ]
    all_topics = [t.topic_name for t in topics]

    return analyze_question_topic_function(q_dicts, all_topics)

@app.get("/api/analysis/pigeonhole")
def get_pigeonhole_analysis(db: Session = Depends(get_db)):
    """
    Pigeonhole Principle: n questions, m topics, ceil(n / m).
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).all()
    topics = db.query(models.Topic).all()

    n = len(questions)
    m = len(topics)

    counts = defaultdict(int)
    for q in questions:
        counts[q.primary_topic or "General"] += 1

    return analyze_pigeonhole_principle(n, m, dict(counts))

@app.get("/api/analysis/counting")
def get_counting_analysis(db: Session = Depends(get_db)):
    """
    Unit 3 counting principles applied directly to question bank.
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).all()

    u1_cnt = sum(1 for q in questions if q.unit == 1)
    u2_cnt = sum(1 for q in questions if q.unit == 2)
    u3_cnt = sum(1 for q in questions if q.unit == 3)
    u4_cnt = sum(1 for q in questions if q.unit == 4)
    u5_cnt = sum(1 for q in questions if q.unit == 5)
    u6_cnt = sum(1 for q in questions if q.unit == 6)

    sum_res = sum_rule([
        {"name": "Unit 1 Choices", "count": u1_cnt},
        {"name": "Unit 2 Choices", "count": u2_cnt},
        {"name": "Unit 3 Choices", "count": u3_cnt},
        {"name": "Unit 4 Choices", "count": u4_cnt},
        {"name": "Unit 5 Choices", "count": u5_cnt},
        {"name": "Unit 6 Choices", "count": u6_cnt}
    ])

    prod_res = product_rule([
        {"name": "Select 1 from Unit 1", "count": u1_cnt},
        {"name": "Select 1 from Unit 2", "count": u2_cnt},
        {"name": "Select 1 from Unit 3", "count": u3_cnt},
        {"name": "Select 1 from Unit 4", "count": u4_cnt},
        {"name": "Select 1 from Unit 5", "count": u5_cnt},
        {"name": "Select 1 from Unit 6", "count": u6_cnt}
    ])

    sim_res = question_paper_selection_simulator(
        unit1_available=min(u1_cnt, 10), unit1_choose=2,
        unit2_available=min(u2_cnt, 10), unit2_choose=2,
        unit3_available=min(u3_cnt, 10), unit3_choose=2
    )

    return {
        "unit_counts": {
            "unit1": u1_cnt, "unit2": u2_cnt, "unit3": u3_cnt,
            "unit4": u4_cnt, "unit5": u5_cnt, "unit6": u6_cnt
        },
        "sum_rule": sum_res,
        "product_rule": prod_res,
        "selection_simulator": sim_res,
        "sample_permutations": permutation(10, 3),
        "sample_combinations": combination(10, 3)
    }

@app.post("/api/counting/permutations")
def calc_permutation(req: schemas.PermutationRequest):
    if req.circular:
        return circular_permutation(req.n)
    elif req.repetition:
        return permutation_with_repetition(req.n, req.r)
    else:
        return permutation(req.n, req.r)

@app.post("/api/counting/combinations")
def calc_combination(req: schemas.CombinationRequest):
    if req.repetition:
        return combination_with_repetition(req.n, req.r)
    else:
        return combination(req.n, req.r)

@app.post("/api/counting/selection-simulator")
def run_paper_simulator(req: schemas.SelectionSimulatorRequest):
    return question_paper_selection_simulator(
        req.unit1_available, req.unit1_choose,
        req.unit2_available, req.unit2_choose,
        req.unit3_available, req.unit3_choose
    )

# ==========================================
# UNIT 4: MODULAR ARITHMETIC ENDPOINTS
# ==========================================

@app.get("/api/analysis/modular-arithmetic")
def get_modular_arithmetic_analysis(db: Session = Depends(get_db)):
    """
    Overview of Unit 4 Modular Arithmetic concepts in the question bank.
    Includes Division Algorithm, Euclid GCD, Modular Inverse, Totient, and CRT demo.
    """
    ensure_seed_data(db)
    u4_questions = db.query(models.Question).filter(models.Question.unit == 4).all()
    
    # Run canonical demo calculations
    div_demo = division_algorithm(360, 24)
    factor_demo = prime_factorization(360)
    gcd_demo = euclid_gcd_steps(252, 198)
    bezout_demo = extended_euclid(252, 198)
    inv_demo = modular_inverse(7, 26)
    phi_demo = euler_phi(75)
    flt_demo = fermat_little_theorem(3, 13)
    crt_demo = chinese_remainder_theorem([2, 3, 2], [3, 5, 7])

    return {
        "unit": 4,
        "name": "Modular Arithmetic",
        "question_count": len(u4_questions),
        "total_marks": sum(q.marks for q in u4_questions),
        "division_algorithm_demo": div_demo,
        "prime_factorization_demo": factor_demo,
        "euclid_gcd_demo": gcd_demo,
        "bezout_identity_demo": bezout_demo,
        "modular_inverse_demo": inv_demo,
        "euler_phi_demo": phi_demo,
        "fermat_little_theorem_demo": flt_demo,
        "chinese_remainder_theorem_demo": crt_demo,
        "questions": [
            {
                "id": q.id,
                "question_number": q.question_number,
                "question_text": q.question_text,
                "marks": q.marks,
                "primary_topic": q.primary_topic,
                "difficulty": q.difficulty
            }
            for q in u4_questions
        ]
    }

@app.post("/api/modular/gcd")
def compute_gcd(req: schemas.GCDRequest):
    return {
        "euclid": euclid_gcd_steps(req.a, req.b),
        "extended": extended_euclid(req.a, req.b)
    }

@app.post("/api/modular/inverse")
def compute_inverse(req: schemas.ModInverseRequest):
    return modular_inverse(req.a, req.m)

@app.post("/api/modular/phi")
def compute_phi(req: schemas.EulerPhiRequest):
    return euler_phi(req.n)

@app.post("/api/modular/fermat")
def compute_fermat(req: schemas.FermatRequest):
    return fermat_little_theorem(req.a, req.p)

@app.post("/api/modular/crt")
def compute_crt(req: schemas.CRTRequest):
    return chinese_remainder_theorem(req.remainders, req.moduli)


# ==========================================
# UNIT 5: GRAPH THEORY ENDPOINTS
# ==========================================

@app.get("/api/analysis/graphs")
def get_graph_theory_analysis(db: Session = Depends(get_db)):
    """
    Overview of Unit 5 Graph Theory applied to Question-Topic Co-occurrence Network.
    """
    ensure_seed_data(db)
    u5_questions = db.query(models.Question).filter(models.Question.unit == 5).all()

    # Build canonical demonstration graph (representing a topic relation network)
    demo_vertices = ["A", "B", "C", "D", "E", "F"]
    demo_edges = [
        ("A", "B", 4),
        ("A", "C", 2),
        ("B", "C", 1),
        ("B", "D", 5),
        ("C", "D", 8),
        ("C", "E", 10),
        ("D", "E", 2),
        ("D", "F", 6),
        ("E", "F", 3)
    ]
    graph_analysis = analyze_graph(demo_vertices, demo_edges, directed=False)
    dijkstra_demo = dijkstra_algorithm(demo_vertices, demo_edges, start_node="A")

    return {
        "unit": 5,
        "name": "Graph Theory",
        "question_count": len(u5_questions),
        "total_marks": sum(q.marks for q in u5_questions),
        "graph_analysis": graph_analysis,
        "dijkstra_demo": dijkstra_demo,
        "questions": [
            {
                "id": q.id,
                "question_number": q.question_number,
                "question_text": q.question_text,
                "marks": q.marks,
                "primary_topic": q.primary_topic,
                "difficulty": q.difficulty
            }
            for q in u5_questions
        ]
    }

@app.post("/api/graphs/dijkstra")
def run_dijkstra(req: schemas.DijkstraRequest):
    default_vertices = ["A", "B", "C", "D", "E", "F"]
    default_edges = [
        ("A", "B", 4), ("A", "C", 2), ("B", "C", 1),
        ("B", "D", 5), ("C", "D", 8), ("C", "E", 10),
        ("D", "E", 2), ("D", "F", 6), ("E", "F", 3)
    ]
    v = req.vertices if req.vertices else default_vertices
    e = [(item[0], item[1], int(item[2])) for item in req.edges] if req.edges else default_edges
    return dijkstra_algorithm(v, e, start_node=req.start_node)


# ==========================================
# UNIT 6: TREES & TRANSPORT NETWORKS ENDPOINTS
# ==========================================

@app.get("/api/analysis/trees")
def get_trees_analysis(db: Session = Depends(get_db)):
    """
    Overview of Unit 6 Trees, BST, Huffman Coding, Kruskal MST, and Max-Flow Min-Cut.
    """
    ensure_seed_data(db)
    u6_questions = db.query(models.Question).filter(models.Question.unit == 6).all()

    # Canonical demonstrations
    demo_vertices = ["A", "B", "C", "D", "E", "F"]
    demo_edges = [
        ("A", "B", 4), ("A", "C", 2), ("B", "C", 1),
        ("B", "D", 5), ("C", "D", 8), ("C", "E", 10),
        ("D", "E", 2), ("D", "F", 6), ("E", "F", 3)
    ]
    kruskal_demo = kruskal_mst(demo_vertices, demo_edges)
    prim_demo = prim_mst(demo_vertices, demo_edges, start_node="A")
    bst_demo = binary_search_tree_ops([50, 30, 70, 20, 40, 60, 80])
    huffman_demo = huffman_coding({"A": 45, "B": 13, "C": 12, "D": 16, "E": 9, "F": 5})

    # Max Flow Min Cut Demo
    flow_vertices = ["s", "v1", "v2", "t"]
    flow_capacities = [
        ("s", "v1", 10),
        ("s", "v2", 5),
        ("v1", "v2", 15),
        ("v1", "t", 10),
        ("v2", "t", 10)
    ]
    flow_demo = max_flow_min_cut_demo("s", "t", flow_vertices, flow_capacities)

    return {
        "unit": 6,
        "name": "Trees & Transport Networks",
        "question_count": len(u6_questions),
        "total_marks": sum(q.marks for q in u6_questions),
        "kruskal_demo": kruskal_demo,
        "prim_demo": prim_demo,
        "bst_demo": bst_demo,
        "huffman_demo": huffman_demo,
        "max_flow_min_cut_demo": flow_demo,
        "questions": [
            {
                "id": q.id,
                "question_number": q.question_number,
                "question_text": q.question_text,
                "marks": q.marks,
                "primary_topic": q.primary_topic,
                "difficulty": q.difficulty
            }
            for q in u6_questions
        ]
    }

@app.post("/api/trees/bst")
def run_bst_ops(req: schemas.BSTRequest):
    return binary_search_tree_ops(req.values)

@app.post("/api/trees/huffman")
def run_huffman(req: schemas.HuffmanRequest):
    return huffman_coding(req.frequencies)

@app.post("/api/trees/mst")
def run_mst_ops():
    demo_vertices = ["A", "B", "C", "D", "E", "F"]
    demo_edges = [
        ("A", "B", 4), ("A", "C", 2), ("B", "C", 1),
        ("B", "D", 5), ("C", "D", 8), ("C", "E", 10),
        ("D", "E", 2), ("D", "F", 6), ("E", "F", 3)
    ]
    return {
        "kruskal": kruskal_mst(demo_vertices, demo_edges),
        "prim": prim_mst(demo_vertices, demo_edges, start_node="A")
    }


@app.get("/api/analysis/repetitions")
def get_repetitions(db: Session = Depends(get_db)):
    """
    Identifies exact repetitions and reworded/similar questions.
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).join(models.Paper).all()
    q_dicts = [
        {
            "id": q.id,
            "question_number": q.question_number,
            "question_text": q.question_text,
            "year": q.paper.year,
            "unit": q.unit,
            "marks": q.marks,
            "primary_topic": q.primary_topic
        }
        for q in questions
    ]

    # Similar question records from DB
    similar_records = db.query(models.SimilarQuestion).all()
    q_map = {q["id"]: q for q in q_dicts}
    sim_pairs = []
    for s in similar_records:
        if s.question_id in q_map and s.similar_question_id in q_map:
            q1 = q_map[s.question_id]
            q2 = q_map[s.similar_question_id]
            sim_pairs.append({
                "question_id": q1["id"],
                "question_text": q1["question_text"],
                "question_number": q1["question_number"],
                "year_1": q1["year"],
                "similar_question_id": q2["id"],
                "similar_question_text": q2["question_text"],
                "similar_question_number": q2["question_number"],
                "year_2": q2["year"],
                "similarity_score": round(s.similarity_score * 100, 1),
                "similarity_type": s.similarity_type,
                "primary_topic": q1["primary_topic"],
                "unit": q1["unit"]
            })

    return analyze_repetitions_and_similarity(q_dicts, sim_pairs)

@app.get("/api/analysis/trends")
def get_trends(db: Session = Depends(get_db)):
    """
    Historical observation trends across years, units, and topics.
    """
    ensure_seed_data(db)
    questions = db.query(models.Question).join(models.Paper).all()
    papers = db.query(models.Paper).all()

    q_dicts = [
        {
            "id": q.id,
            "year": q.paper.year,
            "unit": q.unit,
            "marks": q.marks,
            "primary_topic": q.primary_topic
        }
        for q in questions
    ]
    p_dicts = [{"id": p.id, "year": p.year} for p in papers]

    return analyze_historical_trends(q_dicts, p_dicts)


# ==========================================
# 5. REPORT GENERATION ENDPOINTS
# ==========================================

@app.get("/api/reports/html")
def get_html_report(db: Session = Depends(get_db)):
    """Returns downloadable/printable academic project report in HTML."""
    summary = get_analysis_summary(db)
    units = get_unit_distribution(db)
    topics = get_topic_frequency(db)
    pie = get_pie_analysis(topic_a="Sets", topic_b="Propositional Logic", topic_c=None, db=db)
    php = get_pigeonhole_analysis(db)
    rel = get_relations_analysis(db)
    fn = get_functions_analysis(db)
    counting = get_counting_analysis(db)
    rep = get_repetitions(db)
    trends = get_trends(db)

    full_payload = {
        "summary": summary,
        "units": units,
        "topics": topics,
        "inclusion_exclusion": pie,
        "pigeonhole": php,
        "relations": rel,
        "functions": fn,
        "counting": counting,
        "repetitions": rep,
        "trends": trends
    }

    html_content = generate_academic_report(full_payload)
    return Response(content=html_content, media_type="text/html")

@app.get("/api/reports/download-pdf")
def download_pdf_report():
    """Generates and serves the formal Discrete Mathematics Course Project Viva PDF."""
    pdf_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "Discrete_Mathematics_Course_Project_Viva_Report.pdf"))
    if not os.path.exists(pdf_path):
        from generate_viva_pdf import build_pdf
        build_pdf(pdf_path)
    return FileResponse(
        pdf_path,
        media_type="application/pdf",
        filename="Discrete_Mathematics_Course_Project_Viva_Report.pdf"
    )

@app.get("/api/reports/data")
def get_report_data(db: Session = Depends(get_db)):
    """Returns raw structured report data for frontend dashboard and report viewer."""
    return {
        "summary": get_analysis_summary(db),
        "units": get_unit_distribution(db),
        "topics": get_topic_frequency(db),
        "inclusion_exclusion": get_pie_analysis(topic_a="Sets", topic_b="Propositional Logic", topic_c=None, db=db),
        "pigeonhole": get_pigeonhole_analysis(db),
        "relations": get_relations_analysis(db),
        "functions": get_functions_analysis(db),
        "counting": get_counting_analysis(db),
        "repetitions": get_repetitions(db),
        "trends": get_trends(db)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
