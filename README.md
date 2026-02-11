# Student Performance Prediction System

A machine learning powered platform to predict student academic outcomes and visualize performance trends.

## 🚀 Technical Stack
- **Frontend**: React.js, Chart.js, Lucide Icons, Vanilla CSS (Glassmorphism UI)
- **Backend**: FastAPI (Python), Scikit-Learn, Pandas
- **Models**: RandomForestRegressor (Score Prediction), RandomForestClassifier (Pass/Fail Prediction)
- **Deployment**: Docker-ready with `docker-compose.yml`

## 📂 Project Structure
- `/backend`: FastAPI server, ML training scripts, and model storage.
- `/frontend`: React dashboard and analytics components.
- `docker-compose.yml`: Full stack orchestration.

## 🛠️ Getting Started

### Local Development
1. **Backend**:
   ```bash
   cd backend
   pip install -r requirements.txt
   python generate_data.py
   python app/ml/trainer.py
   uvicorn main:app --reload
   ```
2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Using Docker
```bash
docker-compose up --build
```

## 📊 Features
- **Individual Report**: Input student metrics to get a detailed performance prediction.
- **Visual Dashboard**: Real-time analytics on average scores, pass rates, and feature importance.
- **Predictive Analytics**: Insights into which factors (Study Hours, Attendance, etc.) influence success the most.
