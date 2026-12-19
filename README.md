# Vinit | Portfolio

Personal portfolio of Vinit, a Computer Science Engineering student aspiring to be an AI Engineer.

**Live site:** https://vinit-ten.vercel.app

## Built with

- React + Vite
- Tailwind CSS
- Framer Motion
- Three.js / React Three Fiber
- Lucide React
- FastAPI (contact form backend) with SQLite

## Run locally

Frontend:

    npm install
    npm run dev

Backend (in a second terminal):

    cd backend
    python -m venv venv
    venv\Scripts\activate
    pip install -r requirements.txt
    uvicorn main:app --reload

Create `backend/.env` with:

    SMTP_USER=
    SMTP_PASSWORD=
    TO_EMAIL=
    ALLOWED_ORIGINS=http://localhost:5173

## Customize

All personal details (name, links, skills, projects, journey) live in
`src/config/siteConfig.js`.

## Deployment

- Frontend: Vercel
- Backend: Render (contact emails sent through the Resend API)