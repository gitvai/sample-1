#!/bin/bash

# Dataset generation
echo "Generating dataset..."
python generate_data.py

# Model training and evaluation
echo "Training models and evaluating..."
python app/ml/train_models.py

# Run FastAPI server
echo "Starting FastAPI server..."
uvicorn app.main:app --host 0.0.0.0 --port 8000 --reload
