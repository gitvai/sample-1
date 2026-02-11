from pydantic import BaseModel
from typing import List, Optional, Dict

class StudentInput(BaseModel):
    study_hours: float
    attendance: float
    assignment_completion: float
    internal_marks: float

class ScoreResponse(BaseModel):
    predicted_score: float

class ResultResponse(BaseModel):
    result: str

class FullReportResponse(BaseModel):
    predicted_score: float
    result: str
    risk_level: str
    remarks: str

class AnalyticsResponse(BaseModel):
    average_score: float
    pass_percentage: float
    feature_correlations: Dict[str, float]
    top_risk_factors: List[str]
    distribution: Optional[Dict] = None
    raw_data: Optional[List[Dict]] = None
    student_records: Optional[List[Dict]] = None


