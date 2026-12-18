# CareerPilot-AI

![CI](https://github.com/hemanth0banka/CareerPilot-AI/actions/workflows/ci.yml/badge.svg)

An early-stage AI-assisted career and job-search application with a TypeScript/Express backend and React frontend.

> **Project status:** the repository currently has a very small commit history. Treat this as an in-progress project rather than a production-ready service.

## Intended Workflows Visible in the Repository

The backend and Prisma schema indicate work around:

- User accounts and authentication
- Job discovery and saved jobs
- Job applications and status tracking
- Resume upload and document text extraction
- AI-assisted resume generation and scoring
- Resume templates and generated-resume records
- Scheduled job-provider synchronization and notifications

These are documented from the current repository structure and data model. Feature completeness and runtime behavior still need end-to-end verification.

## Technology Stack

**Backend**
- TypeScript, Node.js, Express
- Prisma ORM and PostgreSQL
- JWT and bcrypt
- Google Generative AI and Xenova Transformers dependencies
- PDF/DOCX parsing and document-generation libraries
- Zod validation and node-cron

**Frontend**
- React, TypeScript, and Vite
- Tailwind CSS
- TanStack Query, Zustand, and React Router
- React Hook Form and Zod

## Repository Structure

- `backend/` — API, Prisma schema, services, repositories, routes, and middleware
- `frontend/` — React client application

## Local Setup

1. Install a compatible Node.js runtime and PostgreSQL.
2. Clone the repository.
3. Install backend and frontend dependencies from their respective directories.
4. Configure the backend database connection and required AI/provider credentials.
5. Generate the Prisma client and apply the database schema using the project's Prisma setup.
6. Start the backend and frontend using their package scripts.

> **TODO: confirm** the exact environment-variable names, Prisma migration/seed sequence, frontend API base URL, and supported provider credentials. No complete setup template is documented at the repository root. Do not commit secrets.

## Data Model

The Prisma schema includes records for users, companies, jobs, saved jobs, applications, resumes, resume templates, and generated resumes.

## Architecture

The backend is organized into route, controller, service, repository, middleware, validation, and domain-oriented modules. The frontend is a separate React application.

## Roadmap / Verification

- [ ] Document exact environment variables and local setup
- [ ] Add verified API endpoint and request/response documentation
- [ ] Add screenshots of the working user flows
- [ ] Confirm feature completeness with end-to-end tests
- [ ] Document deployment steps

## Author

Hemanth Kumar Banka — [GitHub](https://github.com/hemanth0banka)
