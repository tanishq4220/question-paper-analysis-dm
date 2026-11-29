from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime

class TopicBase(BaseModel):
    topic_name: str
    unit: int

class TopicResponse(TopicBase):
    id: int
    question_count: Optional[int] = 0

    class Config:
        from_attributes = True

class QuestionBase(BaseModel):
    question_number: str
    question_text: str
    marks: int = 5
    unit: int = 1
    primary_topic: Optional[str] = None
    subtopics: Optional[str] = None
    difficulty: str = "Medium"
    question_type: str = "Theoretical"

class QuestionCreate(QuestionBase):
    paper_id: str
    topic_ids: Optional[List[int]] = []

class QuestionUpdate(BaseModel):
    question_number: Optional[str] = None
    question_text: Optional[str] = None
    marks: Optional[int] = None
    unit: Optional[int] = None
    primary_topic: Optional[str] = None
    subtopics: Optional[str] = None
    difficulty: Optional[str] = None
    question_type: Optional[str] = None
    topic_ids: Optional[List[int]] = None

class QuestionResponse(QuestionBase):
    id: str
    paper_id: str
    year: Optional[int] = None
    semester: Optional[str] = None
    topics: List[TopicResponse] = []
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class PaperBase(BaseModel):
    year: int
    semester: str = "Semester 3"
    exam_type: str = "End Semester Examination"
    subject: str = "Discrete Mathematics"
    total_marks: int = 100

class PaperCreate(PaperBase):
    id: Optional[str] = None
    file_name: Optional[str] = None

class PaperResponse(PaperBase):
    id: str
    file_name: Optional[str] = None
    question_count: int = 0
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True

class InclusionExclusionRequest(BaseModel):
    topic_a: str
    topic_b: str
    topic_c: Optional[str] = None

class PermutationRequest(BaseModel):
    n: int
    r: int
    repetition: bool = False
    circular: bool = False

class CombinationRequest(BaseModel):
    n: int
    r: int
    repetition: bool = False

class SelectionSimulatorRequest(BaseModel):
    unit1_available: int = 10
    unit1_choose: int = 2
    unit2_available: int = 10
    unit2_choose: int = 2
    unit3_available: int = 10
    unit3_choose: int = 2
    unit4_available: Optional[int] = 10
    unit4_choose: Optional[int] = 2
    unit5_available: Optional[int] = 10
    unit5_choose: Optional[int] = 2
    unit6_available: Optional[int] = 10
    unit6_choose: Optional[int] = 2

# Unit 4: Modular Arithmetic Schemas
class GCDRequest(BaseModel):
    a: int = 252
    b: int = 198

class ModInverseRequest(BaseModel):
    a: int = 7
    m: int = 26

class CRTRequest(BaseModel):
    remainders: List[int] = [2, 3, 2]
    moduli: List[int] = [3, 5, 7]

class EulerPhiRequest(BaseModel):
    n: int = 75

class FermatRequest(BaseModel):
    a: int = 3
    p: int = 13

# Unit 5 & 6 Schemas
class DijkstraRequest(BaseModel):
    start_node: str = "A"
    vertices: Optional[List[str]] = None
    edges: Optional[List[List[Any]]] = None

class HuffmanRequest(BaseModel):
    frequencies: Dict[str, int] = {"A": 45, "B": 13, "C": 12, "D": 16, "E": 9, "F": 5}

class BSTRequest(BaseModel):
    values: List[int] = [50, 30, 70, 20, 40, 60, 80]
