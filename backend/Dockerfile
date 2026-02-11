# Backend Dockerfile
FROM python:3.10-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

# Run trainer script once during build to ensure models exist
RUN python generate_data.py
RUN python app/ml/train_models.py

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
