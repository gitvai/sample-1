from fastapi import APIRouter, HTTPException
import pandas as pd
import json
import os
from app.schemas import AnalyticsResponse

router = APIRouter()

@router.get("/analytics", response_model=AnalyticsResponse)
def get_analytics():

    try:
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
        data_path = os.path.join(base_dir, 'data', 'student_performance.csv')
        
        if not os.path.exists(data_path):
            raise HTTPException(status_code=404, detail="Data not found. Run dataset generation first.")
            
        df = pd.read_csv(data_path)
        
        # Calculations for Analytics
        avg_score = round(float(df['final_score'].mean()), 2)
        pass_rate = round(float((df['pass_fail'] == 1).sum() / len(df) * 100), 2)
        
        # New Distributions
        pass_count = int((df['pass_fail'] == 1).sum())
        fail_count = int((df['pass_fail'] == 0).sum())
        
        # Score Distribution (bins of 10)
        bins = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
        score_dist = pd.cut(df['final_score'], bins=bins).value_counts().sort_index().to_dict()
        formatted_dist = [{"range": str(k), "count": int(v)} for k, v in score_dist.items()]

        # Correlations with final_score (ensure numeric only to ignore student_name)
        correlations = df.corr(numeric_only=True)['final_score'].drop(['final_score', 'pass_fail']).to_dict()

        correlations = {k: round(v, 4) for k, v in correlations.items()}
        
        sorted_factors = sorted(correlations.items(), key=lambda x: abs(x[1]), reverse=True)
        top_risk_factors = [f"{factor[0]} (Strength: {factor[1]})" for factor in sorted_factors]

        # Raw data for scatter plots
        scatter_data = df[['attendance', 'study_hours', 'final_score']].to_dict(orient='records')
        
        # All student records for the table
        student_records = df.to_dict(orient='records')

        return {
            "average_score": avg_score,
            "pass_percentage": pass_rate,
            "feature_correlations": correlations,
            "top_risk_factors": top_risk_factors,
            "distribution": {
                "pass": pass_count,
                "fail": fail_count,
                "scores": formatted_dist
            },
            "raw_data": scatter_data,
            "student_records": student_records
        }


    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

