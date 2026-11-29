from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Text, Table
from sqlalchemy.orm import relationship
from datetime import datetime
from database import Base

question_topics = Table(
    'question_topics',
    Base.metadata,
    Column('question_id', String(36), ForeignKey('questions.id', ondelete="CASCADE"), primary_key=True),
    Column('topic_id', Integer, ForeignKey('topics.id', ondelete="CASCADE"), primary_key=True)
)

class Paper(Base):
    __tablename__ = 'papers'

    id = Column(String(36), primary_key=True, index=True)
    year = Column(Integer, nullable=False, index=True)
    semester = Column(String(50), default="Semester 3")
    exam_type = Column(String(50), default="End Semester Examination")
    subject = Column(String(100), default="Discrete Mathematics")
    total_marks = Column(Integer, default=100)
    file_name = Column(String(255), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    questions = relationship("Question", back_populates="paper", cascade="all, delete-orphan")


class Topic(Base):
    __tablename__ = 'topics'

    id = Column(Integer, primary_key=True, index=True)
    topic_name = Column(String(100), unique=True, nullable=False, index=True)
    unit = Column(Integer, nullable=False, index=True)

    questions = relationship("Question", secondary=question_topics, back_populates="topics")


class Question(Base):
    __tablename__ = 'questions'

    id = Column(String(36), primary_key=True, index=True)
    paper_id = Column(String(36), ForeignKey('papers.id', ondelete="CASCADE"), nullable=False, index=True)
    question_number = Column(String(20), nullable=False)
    question_text = Column(Text, nullable=False)
    marks = Column(Integer, default=5)
    unit = Column(Integer, nullable=False, index=True)
    primary_topic = Column(String(100), nullable=True)
    subtopics = Column(String(255), nullable=True)
    difficulty = Column(String(50), default="Medium")
    question_type = Column(String(50), default="Theoretical")
    created_at = Column(DateTime, default=datetime.utcnow)

    paper = relationship("Paper", back_populates="questions")
    topics = relationship("Topic", secondary=question_topics, back_populates="questions")


class SimilarQuestion(Base):
    __tablename__ = 'similar_questions'

    id = Column(Integer, primary_key=True, autoincrement=True)
    question_id = Column(String(36), ForeignKey('questions.id', ondelete="CASCADE"), nullable=False, index=True)
    similar_question_id = Column(String(36), ForeignKey('questions.id', ondelete="CASCADE"), nullable=False, index=True)
    similarity_score = Column(Float, nullable=False)
    similarity_type = Column(String(50), default="TF-IDF Cosine")


class AnalysisRun(Base):
    __tablename__ = 'analysis_runs'

    id = Column(Integer, primary_key=True, autoincrement=True)
    paper_count = Column(Integer, default=0)
    question_count = Column(Integer, default=0)
    created_at = Column(DateTime, default=datetime.utcnow)
