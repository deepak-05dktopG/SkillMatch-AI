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
│   ├── .env.example           # Copy to .env and set GEMINI_API_KEY
│   └── ...
│
├── frontend/
│   ├── src/                   # React components
│   ├── public/                # Static assets
│   ├── .env.example           # Copy to .env and set VITE_API_URL
│   ├── vite.config.js
│   └── package.json
│
└── README.md
```

### 🔑 Required Environment Variables (at a glance)

| Variable | Used by | Required | Local example | Production |
| --- | --- | --- | --- | --- |
| `GEMINI_API_KEY` | Backend (FastAPI / Gemini) | Yes | `GEMINI_API_KEY=your_api_key_here` in `backend/.env` | Set in Render dashboard (Backend service → Environment) |
| `VITE_API_URL` | Frontend (React + Vite) | Yes | `VITE_API_URL=http://localhost:8000` in `frontend/.env` | Set in Netlify dashboard to `https://skillmatch-ai-api.onrender.com` |

> Never commit a real `.env` file or API key. Commit only `.env.example` with placeholder values. Restart the backend after changing `backend/.env`, and restart/rebuild the frontend after changing `frontend/.env` (Vite reads env vars at startup/build time).

### 🚀 Backend Setup (FastAPI)

```bash
cd backend
python -m venv venv
venv\Scripts\activate  # Windows — or: source venv/bin/activate (Mac/Linux)
pip install -r requirements.txt
```

Create `backend/.env` (copy the example, then fill in your key):

```bash
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
```

```ini
# backend/.env
GEMINI_API_KEY=your_api_key_here
```

- `GEMINI_API_KEY` (**required**) — Google Gemini API key used by the backend to call the AI model. Get one at https://aistudio.google.com/app/apikey . Without it the `/api/match` endpoint cannot run.
- `PORT` (optional, production only) — Render injects `PORT` automatically; locally just pass `--port 8000` to uvicorn as shown below.

Run the backend:

```bash
uvicorn main:app --reload --port 8000
```

🧩 Dependencies: `fastapi`, `uvicorn`, `langchain`, `langchain-google-genai`, `pydantic`, `pdfplumber`, `python-docx` (see `backend/requirements.txt`).

⚙️ API Endpoints

- `POST /api/match` → Upload resume & get match analysis
- `GET  /health` → Server status check

---

### 🎨 Frontend Setup (React + Vite)

```bash
cd frontend
npm install
```

Create `frontend/.env` (copy the example, then point it at your backend):

```bash
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
```

```ini
# frontend/.env — local development
VITE_API_URL=http://localhost:8000
```

- `VITE_API_URL` (**required**) — Base URL of the FastAPI backend, with no trailing slash. Use `http://localhost:8000` for local development and `https://skillmatch-ai-api.onrender.com` for the deployed site. Only variables prefixed with `VITE_` are exposed to the browser, so never put secrets (such as `GEMINI_API_KEY`) in the frontend `.env`.

Run the app:

```bash
npm run dev
```

⚙️ Dependencies: `react`, `react-dom`, `axios`, `bootstrap`, `framer-motion` (see `frontend/package.json`).

---

### 🌐 Deployment

| Platform | Purpose | URL | Environment variables |
| --- | --- | --- | --- |
| 💻 **Netlify** | Frontend | [https://skillmatch-ai.netlify.app](https://skillmatch-ai.netlify.app) | `VITE_API_URL=https://skillmatch-ai-api.onrender.com` |
| ⚙️ **Render** | Backend | [https://skillmatch-ai-api.onrender.com](https://skillmatch-ai-api.onrender.com) | `GEMINI_API_KEY=<your_gemini_api_key>` |

Set the variables above in the Render/Netlify dashboards (not in a committed `.env`), then redeploy/rebuild so the new values take effect — especially for `VITE_API_URL`, which Vite embeds at build time.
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
