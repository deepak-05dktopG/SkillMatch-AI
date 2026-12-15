<h1 align="center">🧠 SkillMatch AI</h1>

<p align="center">
  AI-powered resume analyzer that evaluates candidate resumes against job roles — providing match scores, missing keywords, and feedback using Google Gemini AI.
  <br/><br/>
  🌍 Live Demo  
  🚀 The project is live here:  
  👉 <a href="https://skill-match-ai.netlify.app">SkillMatch AI</a>
</p>

<h3 align="center">☁️ Frontend & Backend are deployed on :</h3>
<p align="center">
  <a href="https://skillmatch-ai.netlify.app/">
    <img src="https://img.shields.io/badge/Frontend-Netlify-blue?style=for-the-badge&logo=netlify" alt="Frontend on Netlify"/>
  </a>
  &nbsp;
  <a href="https://skillmatch-ai-api.onrender.com">
    <img src="https://img.shields.io/badge/Backend-Render-purple?style=for-the-badge&logo=render" alt="Backend on Render"/>
  </a>
</p>

---

## ✨ Features

✅ Upload resumes (`.pdf` / `.docx`)  
✅ Choose or type a **custom job role**  
✅ AI-powered **ATS Match Score (%)**  
✅ Highlights **missing keywords / skills**  
✅ Generates **AI summary feedback**  
✅ Modern, responsive UI with animations  
✅ Deployed on **Render + Netlify** (Zero-cost)

---
### 🧠 How It Works
```
User Uploads Resume + Enters Job Role
                 ↓
Backend extracts text using pdfplumber / python-docx
                 ↓
LangChain builds structured prompt schema for Gemini
                 ↓
Gemini AI analyzes & returns structured JSON
                 ↓
React displays Match %, Missing Keywords & Feedback

```
---

## 🛠️ Tech Stack

- ⚛️ **React + Vite** — Fast, modern frontend  
- 💅 **Bootstrap 5 + Framer Motion** — Responsive UI and smooth animations  
- ⚙️ **FastAPI** — High-performance backend  
- 🧠 **Google Gemini 2.5 Flash** — AI model for structured reasoning  
- 🔗 **LangChain** — LLM orchestration with structured output  
- 📄 **pdfplumber / python-docx** — File text extraction  
- 🧾 **Pydantic** — Reliable data validation  

---

## 📂 Project Structure

```bash
SkillMatch-AI/
├── backend/
│   ├── main.py                # FastAPI entry point
│   ├── models/                # Pydantic schemas
│   ├── utils/                 # Resume parsing functions
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── src/                   # React components
│   ├── public/                # Static assets
│   ├── .env                   # API URL config
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

### 🚀 Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
```

#### Backend environment variables (required)

Create a `.env` file in `backend/` (see `backend/.env.example`); never commit it:

```env
# Required: Google Gemini API key from https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_api_key_here
# Optional locally: Render sets PORT automatically (see backend/Procfile); locally uvicorn defaults to 8000.
# PORT=8000
```

| Variable | Required | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Yes | API key for Google Gemini via LangChain (`langchain-google-genai`). Required for `POST /api/match`; get a key at https://aistudio.google.com/app/apikey |
| `PORT` | No (deployment) | Port bound on Render via `backend/Procfile`: `uvicorn main:app --host 0.0.0.0 --port $PORT`. Leave unset locally and use `--reload` (defaults to 8000). |

On Render, set `GEMINI_API_KEY` in the service Environment settings instead of using a `.env` file.

```bash
uvicorn main:app --reload  # http://localhost:8000
```

🧩 Dependencies: `fastapi`, `uvicorn`, `langchain`, `langchain-google-genai`, `pydantic`, `pdfplumber`, `python-docx`

⚙️ API Endpoints

- `POST /api/match` → Upload resume & get match analysis
- `GET /health` → Server status check

---

### 🎨 Frontend Setup (React + Vite)

```bash
cd frontend
npm install
```

#### Frontend environment variables (required)

Create a `.env` file in `frontend/` (see `frontend/.env.example`); never commit it. Vite only exposes variables prefixed with `VITE_`:

```env
# Required: base URL of the FastAPI backend, with no trailing slash
VITE_API_URL=http://localhost:8000
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Base URL of the FastAPI backend the React app calls. Use `http://localhost:8000` locally, or your deployed backend URL (e.g. `https://skillmatch-ai-api.onrender.com`) in production. |

On Netlify, set `VITE_API_URL` in the site Environment settings and redeploy. Vite bakes env vars in at build time, so restart `npm run dev` locally (or redeploy) after changing them.

```bash
npm run dev
```

⚙️ Dependencies: `react`, `react-dom`, `axios`, `bootstrap`, `framer-motion`
---
### 🌐 Deployment
```
| Platform       | Purpose  | URL                                                                              |
| -------------- | -------- | -------------------------------------------------------------------------------- |
| 💻 **Netlify** | Frontend | [https://skillmatch-ai.netlify.app](https://skillmatch-ai.netlify.app)           |
| ⚙️ **Render**  | Backend  |                                                                                  |

```
---
### 📦 Requirement  
```
Before running the project, make sure you have:
Node.js v18+
Python v3.9+
npm
Git
```
---
### 🧩 Future Vision (v2.0)
- 🚀 B2B SaaS Dashboard for HR teams to:
- Upload multiple job descriptions
- Bulk analyze candidate resumes
- Export ATS reports and ranking lists
---

<h2 align="center">🙋 About Me</h2>

<p align="center">
  Hi, I'm <b>Deepak Kumar</b> 👋 <br/>
  💻 Passionate about <b>Full-Stack Developmen</b> & <b>AI Agents</b><br/>
  🚀 Skilled in <b>Langchain ,MERN Stack, Express.js, TypeScript, SQLite, React, and AI Tools</b><br/>
  🎯 Focused on building <i>clean, beginner-friendly, and interview-ready projects</i>
</p>

<p align="center">
  <a href="https://deepakdigitalcraft.tech"><img src="https://img.shields.io/badge/🌐 Portfolio-blue?style=for-the-badge" /></a>
  <a href="https://www.linkedin.com/in/deepak-05dktopg/"><img src="https://img.shields.io/badge/💼 LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white" /></a>
  <a href="https://github.com/deepak-05dktopG"><img src="https://img.shields.io/badge/🐙 GitHub-181717?style=for-the-badge&logo=github" /></a>
  <a href="mailto:kumardeepak59422@gmail.com"><img src="https://img.shields.io/badge/📧 Email-red?style=for-the-badge" /></a>
</p>

<p align="center">
 ⭐ If you found this project helpful, don’t forget to **star the repo** and support my journey!  
</p>
