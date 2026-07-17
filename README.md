# CreativeShowz — Glamour & Connections 2.0 & Luxury Events Platform

Welcome to the official repository for **CreativeShowz** and **Glamour & Connections 2.0 — The International Wedding Summit for the Indian Luxury Weddings Ecosystem**.

---

## 🌟 Overview

This repository contains:
1. **Frontend Application** (`src/`): Built with **React 19**, **Vite**, and **TypeScript**, featuring state-of-the-art luxury UI/UX, glassmorphism, micro-animations, and dynamic registration workflows.
2. **Backend API Server & Database** (`backend/`): A lightweight, zero-configuration **Express.js** + **SQLite** server providing persistent data storage for Summit Registrations, Event Details, and Contact Inquiries.

---

## 🏗️ Architecture & Database Structure

The backend (`backend/server.js`) connects to a self-healing **SQLite database (`backend/creativeshowz.sqlite`)** and auto-initializes tables and seed records on startup (**CREATE THE DB IF NEEDED**).

### SQLite Database Schema (`creativeshowz.sqlite`)

#### 1. `events` Table
Stores schedule items, speaker details, and venue highlights for CreativeShowz summits and `Before The Vows` sessions.
- `_id` (TEXT, Primary Key): Unique event identifier (e.g. `mumbai-before-the-vows-2026`, `gandc-2026`)
- `title` (TEXT): Event title
- `coverImage` (TEXT): Image path
- `description` (TEXT): Detailed event synopsis
- `keyFactors` (TEXT / JSON): Key takeaways & highlights
- `date`, `time`, `venue` (TEXT): Scheduling info
- `speakers` (TEXT / JSON): Array of speaker objects `{ name, role, image }`
- `bgClass`, `locations` (TEXT / JSON): Styling and venue array

#### 2. `registrations` Table
Stores delegate passes, VIP ticket purchases, and Award Nominations submitted via the frontend forms (`SummitForm.tsx` and `Register.tsx`).
- `id` (TEXT, Primary Key): Generated tracking ID (e.g. `G&C2026-XXXXX` or `CSZ-XXXXXX`)
- `type` / `regType` (TEXT): Pass category (`summit`, `award`, or `general`)
- `tier` / `selectedTier` (TEXT): Pricing package selected
- `stayOption` (TEXT): Fairmont stay option (`with_stay` vs `without_stay`)
- `fullName`, `email`, `phone` (TEXT): Delegate contact details
- `company`, `designation`, `category` (TEXT): Organization and industry tier
- `transactionId` (TEXT): UPI / NEFT bank payment reference
- `notes` (TEXT): Special dietary/VIP lounge requests
- `status` (TEXT): Default `'Pending Verification'`
- `submittedAt` (TEXT): Timestamp

#### 3. `contacts` Table
Stores contact and FAQ form submissions (`Contact.tsx` and `Faq.tsx`).
- `id` (INTEGER, Primary Key Auto-Increment)
- `first_name`, `email`, `phone`, `subject`, `comments`, `createdAt`

---

## 🚀 Getting Started

### 1. Install Dependencies
Run in the root directory to install frontend packages:
```bash
npm install
```
Then install backend dependencies:
```bash
cd backend
npm install
cd ..
```

### 2. Initialize the Database (If Needed)
To manually create the SQLite database file (`backend/creativeshowz.sqlite`) and seed initial events & sample registrations right away:
```bash
npm run init-db
```

### 3. Run the Development Server & Backend
You can run the backend server and frontend concurrently or in two terminal tabs:

**Terminal 1 (Backend API & SQLite DB Server - Port 5000):**
```bash
npm run server
```

**Terminal 2 (Frontend React App - Port 5173):**
```bash
npm run dev
```

---

## 📡 API Endpoints (`http://localhost:5000`)

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Health check and database status |
| `GET` | `/api/allevents` | Fetch all events (parsed JSON fields) |
| `GET` | `/api/showevents/:id` | Fetch single event details by `_id` |
| `POST` | `/api/register` | Submit delegate pass or award nomination registration |
| `GET` | `/api/registrations` | Retrieve all logged registrations |
| `POST` | `/api/contact` | Submit contact inquiry or FAQ form |
| `GET` | `/api/contacts` | Retrieve all logged contact messages |

---

## 🛠️ Fallback JSON Server Support
If you prefer running without SQLite or native compilation, a complete data store is also available in `backend/db.json` which can be served using `json-server`:
```bash
npx json-server --watch backend/db.json --port 5000
```
