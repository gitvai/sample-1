import joblib
import os
import numpy as np

class Predictor:
    def __init__(self):
        base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__)))
        models_dir = os.path.join(base_dir, 'models')
        
        self.reg_model = joblib.load(os.path.join(models_dir, 'score_regression.pkl'))
        self.clf_model = joblib.load(os.path.join(models_dir, 'pass_fail_classifier.pkl'))
        self.scaler = joblib.load(os.path.join(models_dir, 'scaler.pkl'))

    def predict_score(self, study_hours, attendance, assignment_completion, internal_marks):
        features = np.array([[study_hours, attendance, assignment_completion, internal_marks]])
        features_scaled = self.scaler.transform(features)
        score = self.reg_model.predict(features_scaled)[0]
        return round(float(score), 2)

    def predict_result(self, study_hours, attendance, assignment_completion, internal_marks):
        features = np.array([[study_hours, attendance, assignment_completion, internal_marks]])
        features_scaled = self.scaler.transform(features)
        res_idx = int(self.clf_model.predict(features_scaled)[0])
        return "Pass" if res_idx == 1 else "Fail"

    def get_full_report(self, study_hours, attendance, assignment_completion, internal_marks):
        predicted_score = self.predict_score(study_hours, attendance, assignment_completion, internal_marks)
        result = self.predict_result(study_hours, attendance, assignment_completion, internal_marks)
        
        # Risk levels and remarks
        if predicted_score >= 75:
            risk_level = "Low"
            remarks = "Excellent academic performance"
        elif predicted_score >= 60:
            risk_level = "Low"
            remarks = "Good academic performance"
        elif predicted_score >= 40:
            risk_level = "Medium"
            remarks = "Satisfactory, but needs improvement in specific areas"
        else:
            risk_level = "High"
            remarks = "At high risk of failure. Immediate intervention needed."
            
        return {
            "predicted_score": predicted_score,
            "result": result,
            "risk_level": risk_level,
            "remarks": remarks
        }

predictor = Predictor()
