import pandas as pd
import os
from fastapi import APIRouter, HTTPException, Depends, BackgroundTasks

from sqlalchemy.orm import Session
from app.schemas import StudentInput, ScoreResponse, ResultResponse, FullReportResponse
from app.ml.predict import predictor
from app.database import SessionLocal, get_db
from app.models import Student, Prediction

router = APIRouter()

def log_prediction_to_db(data: StudentInput, report: dict, student_name: str = "Unknown"):
    """Offloads the DB commitment and CSV appending to a background worker."""
    db = SessionLocal()
    try:
        # 1. Update SQL Database
        db_student = Student(
            study_hours=data.study_hours,
            attendance=data.attendance,
            assignment_completion=data.assignment_completion,
            internal_marks=data.internal_marks
        )
        db.add(db_student)
        db.commit()
        db.refresh(db_student)
        
        db_prediction = Prediction(
            student_id=db_student.id,
            predicted_score=report["predicted_score"],
            result=report["result"],
            risk_level=report["risk_level"],
            remarks=report["remarks"]
        )
        db.add(db_prediction)
        db.commit()

        # 2. Append to CSV for Analytics Trace
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
        data_path = os.path.join(base_dir, 'data', 'student_performance.csv')
        
        if os.path.exists(data_path):
            new_row = pd.DataFrame([{
                'student_name': student_name,
                'study_hours': data.study_hours,
                'attendance': data.attendance,
                'assignment_completion': data.assignment_completion,
                'internal_marks': data.internal_marks,
                'final_score': report["predicted_score"],
                'pass_fail': 1 if report["result"] == "Pass" else 0
            }])
            new_row.to_csv(data_path, mode='a', header=False, index=False)
            print(f"DEBUG: Successfully appended {student_name} to {data_path}")
    except Exception as e:
        print(f"DEBUG ERROR in log_prediction_to_db: {str(e)}")
    finally:
        db.close()


@router.post("/predict-score", response_model=ScoreResponse)
def predict_score(data: StudentInput):
    try:
        score = predictor.predict_score(
            data.study_hours,
            data.attendance,
            data.assignment_completion,
            data.internal_marks
        )
        return {"predicted_score": score}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/predict-result", response_model=ResultResponse)
def predict_result(data: StudentInput):
    try:
        result = predictor.predict_result(
            data.study_hours,
            data.attendance,
            data.assignment_completion,
            data.internal_marks
        )
        return {"result": result}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.post("/student-report", response_model=FullReportResponse)
def student_report(data: StudentInput, background_tasks: BackgroundTasks, student_name: str = "Unknown"):
    try:
        print(f"DEBUG: Generating report for student: {student_name}")
        report = predictor.get_full_report(
            data.study_hours,
            data.attendance,
            data.assignment_completion,
            data.internal_marks
        )
        
        # We now log synchronously to ensure the CSV is updated BEFORE the frontend re-fetches analytics
        log_prediction_to_db(data, report, student_name)
        
        return report


    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


