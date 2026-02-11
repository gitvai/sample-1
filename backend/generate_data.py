import pandas as pd
import numpy as np
import os

def generate_student_data(n=300):
    np.random.seed(42)
    
    # Generate features according to Phase 1 requirements
    study_hours = np.random.uniform(0, 10, n)  # 0–10 hrs/day
    attendance = np.random.uniform(50, 100, n)  # 50–100 %
    assignment_completion = np.random.uniform(0, 10, n)  # 0–10 Assignments Done
    internal_marks = np.random.uniform(0, 30, n)  # 0–30

    
    # Generate target: Final Score (0–100) using the specified logic
    # final_score = (study_hours * 5) + (attendance * 0.3) + (assignment_completion * 2) + internal_marks + random_noise
    # Note: assignment_completion weighted more now to compensate for scale change
    noise = np.random.normal(0, 2, n)
    final_score = (
        (study_hours * 5) + 
        (attendance * 0.3) + 
        (assignment_completion * 2.0) + 
        internal_marks + 
        noise
    )

    
    # Clip final_score to 0-100 range
    final_score = np.clip(final_score, 0, 100)
    
    # Pass/Fail rule: final_score >= 40 → Pass (1), else → Fail (0)
    pass_fail = (final_score >= 40).astype(int)
    
    names = [
        "James Smith", "Michael Johnson", "Robert Williams", "David Brown", "Richard Jones",
        "Joseph Garcia", "Thomas Miller", "Charles Davis", "Christopher Rodriguez", "Daniel Martinez",
        "Matthew Hernandez", "Anthony Lopez", "Mark Gonzalez", "Donald Wilson", "Steven Anderson",
        "Paul Thomas", "Andrew Taylor", "Joshua Moore", "Kenneth Jackson", "Kevin Martin",
        "John Lee", "David Perez", "Sarah Thompson", "Karen White", "Nancy Harris",
        "Betty Sanchez", "Margaret Clark", "Sandra Ramirez", "Ashley Lewis", "Dorothy Robinson",
        "Kimberly Walker", "Emily Young", "Donna Allen", "Michelle King", "Carol Wright",
        "Amanda Scott", "Melissa Torres", "Deborah Nguyen", "Stephanie Hill", "Rebecca Flores",
        "James Adams", "John Nelson", "Robert Baker", "Michael Hall", "William Rivera",
        "David Campbell", "Richard Mitchell", "Joseph Carter", "Thomas Roberts", "Charles Gomez",
        "Christopher Phillips", "Daniel Evans", "Matthew Turner", "Anthony Diaz", "Mark Reyes"
    ]
    # Expand to n records
    full_names = [f"{np.random.choice(names)} ({100 + i})" for i in range(n)]

    df = pd.DataFrame({
        'student_name': full_names,
        'study_hours': np.round(study_hours, 1),
        'attendance': np.round(attendance, 1),
        'assignment_completion': np.round(assignment_completion, 1),
        'internal_marks': np.round(internal_marks, 1),
        'final_score': np.round(final_score, 1),
        'pass_fail': pass_fail
    })

    
    # Output: data/student_performance.csv
    output_dir = os.path.join(os.path.dirname(__file__), 'data')
    if not os.path.exists(output_dir):
        os.makedirs(output_dir)
        
    output_path = os.path.join(output_dir, 'student_performance.csv')
    df.to_csv(output_path, index=False)
    print(f"Dataset generated at {output_path}")

if __name__ == "__main__":
    generate_student_data()
