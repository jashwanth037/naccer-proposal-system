# NaCCER — R&D Proposal Evaluation System

NaCCER is an AI-assisted proposal evaluation platform I built to automate the initial screening and scoring of R&D project proposals.  
It evaluates each proposal across multiple technical and business-relevant dimensions and provides a PASS / REVIEW / FAIL verdict along with a risk assessment.

This project combines backend APIs, frontend UI, secure authentication, and an ML-based scoring engine — all structured for clarity and extensibility.

---

## Features

- Proposal submission form with structured fields  
- ML-based scoring across *6 key dimensions*: technical feasibility, financial viability, novelty, industry relevance, safety compliance, and environmental impact  
- Backend REST APIs for evaluation & proposals  
- Secure authentication with JWT and role-based access control  
- Token refresh and auto logout on expiry  
- Comprehensive test suite using `pytest` with isolated SQLite testing

---

## Tech Stack

### Frontend
- React.js  
- Axios  
- CSS

### Backend
- Python  
- FastAPI  
- SQLAlchemy ORM  
- JWT Authentication  
- pytest

---

## Why I Built This

I wanted a platform that goes beyond simple manual evaluation by:

- Reducing bias through objective scoring
- Automating most of the repetitive assessment work
- Allowing reviewers to focus on only borderline cases
- Structuring backend validation and authentication correctly
- Integrating ML scoring in a real-world workflow

---

## How It Works

1. Users register and authenticate via JWT tokens
2. Authenticated users submit R&D proposals
3. Backend validates input using schema rules
4. Proposal is sent to the ML scoring engine
5. Scores are computed on each dimension
6. Verdict (PASS / REVIEW / FAIL) and risk metrics are returned
7. Role-based access control protects sensitive endpoints

---

## Quick Start

### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
python -m uvicorn main:app --reload
```

Backend runs on: `http://localhost:8000`
API Docs: `http://localhost:8000/docs`

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

Frontend runs on: `http://localhost:3000`

## Project Structure

naccer-proposal-system/
├── backend/
│   ├── routers/
│   ├── utils/
│   ├── tests/
│   ├── main.py
│   ├── models.py
│   ├── database.py
│   ├── config.py
│   ├── logger.py
│   ├── ml_engine.py
│   ├── requirements.txt
│   └── .env
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── .github/
│   └── workflows/
└── README.md

## Testing
```bash
cd backend
pytest --cov=. --cov-report=term-missing
```

## Author

Jashwanth Diddukoori
Email: jashwanth3007@gmail.com
GitHub: https://github.com/jashwanth037
