# GrowMart (Next.js + FastAPI + SQLite)

Green-themed storefront for a gardening business (tools, pots, flowers, soil) with cart + **manual checkout** (pay on delivery/invoice).

## Repo structure

- `frontend/`: Next.js (App Router) + Tailwind UI
- `backend/`: FastAPI + SQLite API

## Backend (FastAPI)

### Setup

```bash
cd backend
python -m venv .venv
.\.venv\Scripts\activate
pip install -r requirements.txt
```

### Configure env

- Copy `backend/.env.example` to `backend/.env`
- Set `JWT_SECRET` to a unique secret

### Run

```bash
cd backend
.\.venv\Scripts\activate
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`.

### Seed products (optional)

On first run, the API auto-seeds a small starter catalog if the products table is empty.

You can also seed manually:

```bash
cd backend
.\.venv\Scripts\activate
python seed.py
```

## Frontend (Next.js)

### Prerequisite

You need Node.js installed (so `node` / `npm` / `npx` are available).

### Setup

```bash
cd frontend
npm install
```

### Configure env

- Copy `frontend/.env.local.example` to `frontend/.env.local`
- Set `NEXT_PUBLIC_API_BASE_URL` (default: `http://localhost:8000`)

### Run

```bash
cd frontend
npm run dev
```

Open `http://localhost:3000`.

## Basic test flow

- Visit `/products` → add items to cart
- Visit `/cart` → checkout
- Visit `/checkout` → place order (stored in SQLite)
- Visit `/account` → register/login → view `/orders/me` history

