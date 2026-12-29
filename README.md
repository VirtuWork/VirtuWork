# WorkSync

**AI-Powered Gamified Virtual Workspace for Collaborative Project Management**

WorkSync combines a 2D multiplayer virtual office with structured project management, real-time audio/video meetings, contribution-based gamification, and local-first AI workflows.

---

## Key Capabilities

- **2D Virtual Office (Phaser 3):** Customizable avatars, spatial movement, collision zones, meeting rooms, and interactive project task kiosks.
- **Multiplayer Presence & Sync:** Real-time character movement, availability statuses, proximity chat, and live workspace updates over FastAPI WebSockets.
- **Voice & Video Meetings:** Low-latency 1:1 calls, group video rooms, and screen sharing powered by LiveKit (WebRTC).
- **Collaborative Project Management:** Multi-tenant organizations, role-based access control, projects, Kanban task boards, comments, and activity logs.
- **Contribution Gamification:** XP, levels, achievements, and unlockable avatar rewards tied to completed tasks and project milestones.
- **AI Project Workflows:** Local LLM assistance via Ollama (project Q&A, task generation, meeting summarization, action-item extraction, risk analysis) and speech transcription via Whisper / `faster-whisper`.

---

## Technology Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React, Vite, TypeScript, Tailwind CSS, Phaser 3, React Router, Zustand |
| **Backend** | Python, FastAPI, SQLAlchemy, Pydantic, Alembic |
| **Database** | PostgreSQL |
| **Real-Time** | FastAPI WebSockets (presence & sync), LiveKit / WebRTC (audio/video/screen share) |
| **AI** | Ollama (local LLM inference), Whisper / `faster-whisper` (speech-to-text) |
| **Tooling** | Docker, Docker Compose, Pytest, ESLint, Prettier |

---

## Repository Layout

```text
WorkSync/
├── frontend/               # React + Vite + TypeScript + Tailwind + Phaser 3 client
├── backend/                # FastAPI modular monolith (API, models, schemas, services, Alembic)
├── docker-compose.yml      # Local development stack (PostgreSQL, LiveKit, backend, frontend)
└── README.md               # Project overview and developer guide
```

---

## Contributing

WorkSync uses [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(<scope>): ...` — new feature
- `fix(<scope>): ...` — bug fix
- `test(<scope>): ...` — tests
- `docs(<scope>): ...` — documentation
- `chore(<scope>): ...` — tooling or configuration
- `refactor(<scope>): ...` — internal code restructuring

Run backend tests (`pytest`) and frontend checks (`tsc`, `eslint`, `vite build`) before committing changes.
