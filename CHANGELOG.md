# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - Initial Release

### Added

- Resume upload support for `.pdf` and `.docx` files, with text extraction using `pdfplumber` and `python-docx`.
- Ability to choose a predefined job role or enter a custom job description.
- AI-powered ATS match analysis using Google Gemini 2.5 Flash via LangChain with structured Pydantic output.
- Match score (0-100) evaluating how well a resume aligns with a job description.
- Missing keywords/skills detection (5-10 items) for skills present in the job description but absent from the resume.
- Learning links for each missing skill, prioritizing free, high-quality courses (e.g., W3Schools, freeCodeCamp, edX, official documentation) with a Google search fallback.
- Concise AI-generated summary feedback in a friendly, encouraging career-coach tone.
- FastAPI backend with `POST /api/match` for resume match analysis and `GET /health` for server status checks.
- React + Vite frontend with Bootstrap 5 and Framer Motion, providing a modern, responsive UI with animations.
- Deployment of the frontend on Netlify and the backend on Render.

[Unreleased]: https://github.com/deepak-05dktopG/SkillMatch-AI/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/deepak-05dktopG/SkillMatch-AI/releases/tag/v1.0.0
