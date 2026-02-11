from sqlalchemy import Column, Integer, Float, String, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base

class Student(Base):
    __tablename__ = "students"
    
    id = Column(Integer, primary_key=True, index=True)
    study_hours = Column(Float)
    attendance = Column(Float)
    assignment_completion = Column(Float)
    internal_marks = Column(Float)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    predictions = relationship("Prediction", back_populates="student")

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"))
    predicted_score = Column(Float)
    result = Column(String) # "Pass" or "Fail"
    risk_level = Column(String)
    remarks = Column(String)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    student = relationship("Student", back_populates="predictions")

class Evaluation(Base):
    __tablename__ = "evaluations"
    
    id = Column(Integer, primary_key=True, index=True)
    metric_type = Column(String) # "regression" or "classification"
    metrics_json = Column(JSON)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
