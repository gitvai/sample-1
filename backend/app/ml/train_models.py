import pandas as pd
import numpy as np
import os
import joblib
import json
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.metrics import (
    mean_absolute_error, 
    mean_squared_error, 
    r2_score, 
    accuracy_score, 
    precision_score, 
    recall_score, 
    f1_score, 
    confusion_matrix
)

def train_and_evaluate():
    # Paths (adjusting to Phase 4 structure)
    base_dir = os.path.dirname(os.path.dirname(os.path.dirname(__file__))) # points to backend/
    data_path = os.path.join(base_dir, 'data', 'student_performance.csv')
    models_dir = os.path.join(base_dir, 'models')
    eval_dir = os.path.join(base_dir, 'evaluation')
    
    if not os.path.exists(models_dir):
        os.makedirs(models_dir)
    if not os.path.exists(eval_dir):
        os.makedirs(eval_dir)

    # Load dataset
    if not os.path.exists(data_path):
        print(f"Error: Dataset not found at {data_path}")
        return

    df = pd.read_csv(data_path)
    
    # Features and Targets
    X = df[['study_hours', 'attendance', 'assignment_completion', 'internal_marks']]
    y_reg = df['final_score']
    y_clf = df['pass_fail']
    
    # Train/Test Split (80/20)
    X_train, X_test, y_reg_train, y_reg_test, y_clf_train, y_clf_test = train_test_split(
        X, y_reg, y_clf, test_size=0.2, random_state=42
    )
    
    # Standard Scaling
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # 1. Regression Model (Linear Regression)
    reg_model = LinearRegression()
    reg_model.fit(X_train_scaled, y_reg_train)
    reg_preds = reg_model.predict(X_test_scaled)
    
    # Regression Metrics
    mae = mean_absolute_error(y_reg_test, reg_preds)
    rmse = np.sqrt(mean_squared_error(y_reg_test, reg_preds))
    r2 = r2_score(y_reg_test, reg_preds)
    
    # 2. Classification Model (Logistic Regression)
    clf_model = LogisticRegression()
    clf_model.fit(X_train_scaled, y_clf_train)
    clf_preds = clf_model.predict(X_test_scaled)
    
    # Classification Metrics
    accuracy = accuracy_score(y_clf_test, clf_preds)
    precision = precision_score(y_clf_test, clf_preds)
    recall = recall_score(y_clf_test, clf_preds)
    f1 = f1_score(y_clf_test, clf_preds)
    conf_matrix = confusion_matrix(y_clf_test, clf_preds).tolist()
    
    # Save Metrics
    metrics = {
        "regression": {
            "mae": round(mae, 4),
            "rmse": round(rmse, 4),
            "r2_score": round(r2, 4)
        },
        "classification": {
            "accuracy": round(accuracy, 4),
            "precision": round(precision, 4),
            "recall": round(recall, 4),
            "f1_score": round(f1, 4),
            "confusion_matrix": conf_matrix
        }
    }
    
    with open(os.path.join(eval_dir, 'metrics.json'), 'w') as f:
        json.dump(metrics, f, indent=4)
    
    # Save models and scaler
    joblib.dump(reg_model, os.path.join(models_dir, 'score_regression.pkl'))
    joblib.dump(clf_model, os.path.join(models_dir, 'pass_fail_classifier.pkl'))
    joblib.dump(scaler, os.path.join(models_dir, 'scaler.pkl'))
    
    print("Evaluation Results:")
    print(f"Regression - MAE: {mae:.4f}, RMSE: {rmse:.4f}, R2: {r2:.4f}")
    print(f"Classification - Accuracy: {accuracy:.4f}, Precision: {precision:.4f}, Recall: {recall:.4f}, F1: {f1:.4f}")
    print(f"Metrics saved to {os.path.join(eval_dir, 'metrics.json')}")
    print(f"Models saved to {models_dir}")

if __name__ == "__main__":
    train_and_evaluate()
