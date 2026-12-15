# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0]

### Added

- Initial release of SkillMatch AI, an AI-powered resume analyzer that evaluates candidate resumes against job roles.
- Resume upload for `.pdf` and `.docx` files, with text extraction using `pdfplumber` and `python-docx`.
- Ability to choose a predefined job role or enter a custom job role.
- AI-powered ATS match score (%), highlighting of missing keywords/skills, and AI-generated summary feedback.
- Resume analysis powered by Google Gemini 2.5 Flash via LangChain structured output, with Pydantic-validated responses.
- FastAPI backend exposing `POST /api/match` for resume match analysis and `GET /health` for server status checks.
- React + Vite frontend with Bootstrap 5 and Framer Motion, providing a modern, responsive UI with animations.
- Deployment of the frontend on Netlify and the backend on Render.
