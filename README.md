# NaCCER R&D Proposal Auto-Evaluation System

AI-powered system to automatically evaluate R&D proposals for coal industry relevance, technical feasibility, financial viability, and novelty.

## Features

- 🔐 User Authentication (JWT)
- 📝 Proposal Submission & Management
- 🤖 AI/ML Based Evaluation (Coal Industry Specific)
- 📊 Real-time Scoring & Feedback
- 📁 File Upload Support
- 🎨 Professional UI
- ✅ Full Test Coverage
- 🚀 Production Ready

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


## Deployment

- **Backend**: Render.com
- **Frontend**: Vercel.com
- **Database**: SQLite (upgradeable to PostgreSQL)

## Testing
```bash
cd backend
pytest --cov=. --cov-report=term-missing
```

## Author

Jashwanth Diddukoori
Email: jashwanth3007@gmail.com
GitHub: https://github.com/jashwanth037