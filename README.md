# DevAI Autonomous Workspace

DevAI Autonomous Workspace is a full-stack AI-powered development assistant that turns a natural-language feature request into an architectural plan, generated code, and a QA verification loop. The application uses a three-agent workflow:

- PM Agent: creates the product and technical blueprint
- Developer Agent: generates implementation code
- QA Agent: checks the output and triggers improvement loops when needed

The frontend is a React + Vite app, and the backend is an Express server powered by LangGraph and a Groq-backed LLM.

## Project Overview

This project is designed to simulate an autonomous software development workflow. A user enters a prompt, and the backend runs the agent pipeline to produce:

- a project architecture plan
- generated code
- verification logs
- iteration history

## Tech Stack

- Frontend: React, TypeScript, Vite, Tailwind CSS
- Backend: Node.js, Express, TypeScript, Bun
- AI Workflow: LangGraph, LangChain, Groq
- Containerization: Docker + Docker Compose

## Project Structure

```text
.
├── client/                 # React frontend
├── server/                 # Express + AI workflow backend
├── docker-compose.yml      # Docker Compose configuration
└── README.md               # Project documentation
```

## Prerequisites

Before running the project, make sure you have:

- Node.js 20+ or newer
- Bun installed
- Docker and Docker Compose (for containerized runs)
- A Groq API key

## Environment Variables

Create environment files before running the app.

### Server environment

Create a file named server/.env with:

```env
PORT=4200
FRONTEND_URL=http://localhost:5173
GROQ_API_KEY=your_groq_api_key_here
```

### Client environment

Create a file named client/.env with:

```env
VITE_API_URL=http://localhost:4200
```

## Run from GitHub

### 1) Clone the repository

```bash
git clone https://github.com/satish-sharma360/DevAI.git
cd devai
```

### 2) Install backend dependencies

```bash
cd server
bun install
```

### 3) Install frontend dependencies

```bash
cd ../client
npm install
```

### 4) Start the backend

Open a terminal and run:

```bash
cd server
bun run dev
```

The backend will start on:

- http://localhost:4200

### 5) Start the frontend

Open a second terminal and run:

```bash
cd client
npm run dev
```

The frontend will start on:

- http://localhost:5173

## Run with Docker

### 1) Create environment files

Make sure both of the following files exist:

- server/.env
- client/.env

### 2) Build and start the containers

From the project root:

```bash
docker compose up --build
```

This will start:

- frontend on http://localhost:5173
- backend on http://localhost:4200

### 3) Stop the containers

```bash
docker compose down
```

## How the Application Works

1. The user enters a development prompt in the UI.
2. The frontend sends the prompt to the backend endpoint POST /api/pipeline/execute.
3. The backend runs the three-agent workflow:
   - PM Agent plans the implementation
   - Developer Agent writes code
   - QA Agent verifies the output
4. The result is displayed in the UI with the architecture plan, generated code, and verification status.

## Useful Commands

### Backend

```bash
cd server
bun run dev
```

### Frontend

```bash
cd client
npm run dev
```

### Docker

```bash
docker compose up --build
docker compose down
```

## Notes

- The backend requires a valid Groq API key to run the AI workflow.
- If the QA step reports issues, the developer agent can be retried automatically up to a limited number of iterations.
- You may need to adjust CORS settings if you run the frontend and backend on different hosts or ports.

## License

This project is intended for learning and development purposes.
