# Expense Tracker

Full-stack expense tracker with AI quick-add, monthly insights and dark mode.

**Live:** <your-vercel-url> | **API:** <your-render-url>

## Features
- JWT auth, change password with current-password check
- Income/expense transactions with filters, edit and delete
- Categories, auto-created from transactions
- AI quick-add: "spent 450 on zomato yesterday" gives a previewed transaction (Gemini)
- Monthly insights: savings rate, trends, top category, spikes
- Doughnut chart, dark mode, toasts, skeleton loaders

## Tech
React 19, Vite, Tailwind, Redux Toolkit, Formik, Yup, Chart.js | Node, Express 5, MongoDB, Mongoose | Gemini API

## Security
Helmet, rate limiting (global, auth and AI), bcrypt, input validation, AI output validated server-side, API key never exposed to the client

## Run locally
    git clone <repo-url>
    cd backend && npm i && cp .env.example .env && npm start
    cd frontend && npm i && npm run dev

Frontend `.env`: `VITE_BASE_URL=http://localhost:8000`

## Screenshots
(add dashboard, dark mode and quick-add images)