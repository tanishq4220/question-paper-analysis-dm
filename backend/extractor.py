"""
Question Paper Extractor:
Uses PyMuPDF (fitz) for PDF files and text segmentation for TXT/PDF uploads.
Extracts questions, numbers, marks, and auto-classifies them.
"""
import pymupdf as fitz # PyMuPDF
import re
import uuid
from typing import List, Dict, Any
from classifier import classify_question_text

QUESTION_PATTERN = re.compile(
    r'(?m)^(?:Q\.?\s*(\d+[a-z]?)|Question\s*(\d+[a-z]?)|(\d+)[\.\)])\s*(.*?)(?=(?:^Q\.?\s*\d+|^Question\s*\d+|^\d+[\.\)]|\Z))',
    re.DOTALL | re.IGNORECASE
)

MARKS_PATTERN = re.compile(r'\[?\b(\d+)\s*(?:marks?|mark|m)\b\]?|\((\d+)\s*(?:marks?|mark|m)?\)', re.IGNORECASE)

def extract_text_from_pdf(pdf_bytes: bytes) -> str:
    """Extracts raw text stream from PDF using PyMuPDF."""
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    text_content = []
    for page in doc:
        text_content.append(page.get_text())
    return "\n".join(text_content)

def parse_questions_from_text(raw_text: str, default_marks: int = 5) -> List[Dict[str, Any]]:
    """
    Parses questions from paper text and applies classifier.
    """
    matches = list(QUESTION_PATTERN.finditer(raw_text))
    extracted = []
    
    if matches:
        for idx, match in enumerate(matches):
            q_num = match.group(1) or match.group(2) or match.group(3) or f"{idx+1}"
            q_text = match.group(4).strip()
            
            # Clean marks from text and extract marks if present
            marks_match = MARKS_PATTERN.search(q_text)
            marks = default_marks
            if marks_match:
                marks_val = marks_match.group(1) or marks_match.group(2)
                try:
                    marks = int(marks_val)
                except ValueError:
                    marks = default_marks
            
            # Remove marks notation from question text for clean display
            cleaned_text = MARKS_PATTERN.sub('', q_text).strip()
            # If text is too short, keep original
            if len(cleaned_text) < 10:
                cleaned_text = q_text
                
            if len(cleaned_text) > 15: # Ignore trivial headings or empty segments
                classification = classify_question_text(cleaned_text)
                extracted.append({
                    "id": str(uuid.uuid4()),
                    "question_number": f"Q{q_num}",
                    "question_text": cleaned_text,
                    "marks": marks,
                    "unit": classification["unit"],
                    "primary_topic": classification["primary_topic"],
                    "subtopics": ", ".join(classification["subtopics"]),
                    "difficulty": "Medium" if marks <= 6 else "Hard",
                    "question_type": "Analytical" if "prove" in cleaned_text.lower() or "find" in cleaned_text.lower() else "Theoretical"
                })
    else:
        # Fallback: Split by double newlines or paragraph breaks
        lines = [line.strip() for line in raw_text.split("\n\n") if len(line.strip()) > 25]
        for idx, para in enumerate(lines[:20]):
            classification = classify_question_text(para)
            extracted.append({
                "id": str(uuid.uuid4()),
                "question_number": f"Q{idx+1}",
                "question_text": para,
                "marks": default_marks,
                "unit": classification["unit"],
                "primary_topic": classification["primary_topic"],
                "subtopics": ", ".join(classification["subtopics"]),
                "difficulty": "Medium",
                "question_type": "Theoretical"
            })
            
    return extracted
