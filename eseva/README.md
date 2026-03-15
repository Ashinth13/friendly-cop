# 🛡️ ESEVA – Cop Friendly App
### Full Stack DBMS Project | React + Node.js + MySQL

---

## 📁 Project Structure

```
eseva/
├── backend/          ← Node.js + Express API
│   ├── config/       ← MySQL connection
│   ├── controllers/  ← Business logic
│   ├── middleware/   ← JWT auth
│   ├── routes/       ← API routes
│   ├── uploads/      ← Evidence files (auto-created)
│   ├── .env          ← Environment variables
│   ├── schema.sql    ← Database schema
│   └── server.js     ← Entry point
└── frontend/         ← React + Vite + TailwindCSS
    └── src/
        ├── components/
        │   ├── citizen/   ← SOS, FileComplaint, ViewComplaints, AnonymousTip
        │   ├── police/    ← ComplaintDashboard, UploadEvidence
        │   └── shared/    ← Navbar, StatusBadge, LoadingSpinner
        ├── pages/         ← IntroPage, Login, Register, CitizenDashboard, PoliceDashboard
        ├── types/         ← TypeScript interfaces
        └── utils/         ← Axios API helper
```

---

## ⚙️ Prerequisites

Make sure you have these installed:

| Tool    | Version  | Download |
|---------|----------|----------|
| Node.js | v18+     | https://nodejs.org |
| MySQL   | v8+      | https://dev.mysql.com/downloads/ |
| npm     | v9+      | Comes with Node.js |

---

## 🚀 Step-by-Step Setup

### STEP 1 — Set Up the Database

Open **MySQL Workbench** or your MySQL terminal and run:

```sql
-- Option A: MySQL terminal
mysql -u root -p
source C:/path/to/eseva/backend/schema.sql

-- Option B: MySQL Workbench
-- Open schema.sql and click the lightning bolt (Execute) button
```

This creates the `eseva_db` database and all 5 tables.

---

### STEP 2 — Configure Backend

1. Open `backend/.env`
2. Change `your_mysql_password_here` to your actual MySQL root password:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_actual_password
DB_NAME=eseva_db
JWT_SECRET=eseva_super_secret_jwt_key_2024_change_this
PORT=5000
```

---

### STEP 3 — Install & Run Backend

Open a terminal in VS Code (`Ctrl + ~`) and run:

```bash
cd backend
npm install
npm run dev
```

You should see:
```
🚀 ESEVA backend running at http://localhost:5000
✅ MySQL connected successfully
```

---

### STEP 4 — Install & Run Frontend

Open a **second terminal** in VS Code and run:

```bash
cd frontend
npm install
npm run dev
```

You should see:
```
  VITE v5.x.x  ready in xxx ms
  ➜  Local:   http://localhost:5173/
```

---

### STEP 5 — Open the App

Open your browser and go to: **http://localhost:5173**

---

## 🧪 How to Test the App

### As a Citizen:
1. Click **Get Started** → Register with role **Citizen**
2. Login → You'll see the Citizen Dashboard
3. **SOS Tab** — Tap the red SOS button (allows GPS location)
4. **File Complaint Tab** — Fill in and submit a complaint
5. **My Complaints Tab** — View complaint status and officer notes
6. **Submit Tip Tab** — Submit an anonymous tip

### As a Police Officer:
1. Register a new account with role **Police Officer**
2. Login → You'll see the Officer Dashboard
3. **Complaints Tab** — View all complaints, update status, add notes, upload evidence
4. **SOS Alerts Tab** — See active SOS alerts with GPS links, mark as responded/resolved
5. **Tips Tab** — Review submitted tips, update their status

---

## 🌐 API Endpoints

| Method | Endpoint                    | Auth     | Description              |
|--------|-----------------------------|----------|--------------------------|
| POST   | /api/auth/register          | Public   | Register user            |
| POST   | /api/auth/login             | Public   | Login                    |
| GET    | /api/auth/me                | Token    | Get current user         |
| POST   | /api/complaints             | Citizen  | File a complaint         |
| GET    | /api/complaints/my          | Citizen  | Get my complaints        |
| GET    | /api/complaints/all         | Officer  | Get all complaints       |
| PUT    | /api/complaints/:id         | Officer  | Update complaint status  |
| POST   | /api/sos                    | Citizen  | Send SOS alert           |
| GET    | /api/sos/all                | Officer  | Get all SOS alerts       |
| PUT    | /api/sos/:id/respond        | Officer  | Respond to SOS           |
| PUT    | /api/sos/:id/resolve        | Officer  | Resolve SOS              |
| POST   | /api/tips                   | Public   | Submit tip               |
| GET    | /api/tips/all               | Officer  | Get all tips             |
| PUT    | /api/tips/:id               | Officer  | Update tip status        |
| POST   | /api/evidence               | Officer  | Upload evidence file     |
| GET    | /api/evidence/:complaint_id | Token    | Get evidence for case    |

---

## 🐛 Common Errors & Fixes

### ❌ "Access denied for user 'root'@'localhost'"
→ Wrong MySQL password in `.env`. Double-check your MySQL password.

### ❌ "Unknown database 'eseva_db'"
→ You haven't run `schema.sql` yet. Run STEP 1 again.

### ❌ "ECONNREFUSED 127.0.0.1:3306"
→ MySQL service is not running.
- Windows: Open Services → Start "MySQL80"
- Mac: `brew services start mysql`

### ❌ Frontend shows blank page
→ Make sure backend is running on port 5000 before starting frontend.

### ❌ "npm not found" or "node not found"
→ Node.js is not installed. Download from https://nodejs.org

### ❌ Port 5000 already in use
→ Change `PORT=5001` in `.env` and update `vite.config.ts` proxy target to `http://localhost:5001`

---

## 🗄️ Database Tables

| Table       | Purpose                              |
|-------------|--------------------------------------|
| users       | Citizens and police officers         |
| complaints  | Filed complaints with status tracking|
| sos_alerts  | Emergency SOS alerts with GPS        |
| evidence    | Files uploaded against complaints    |
| tips        | Anonymous community tips             |

---

## 🎨 Design

- **Primary Color:** `#2f2f33` (dark charcoal)
- **Background:** `#f5f6f7` (light gray)
- **Accent:** `#e63946` (emergency red)
- **Success:** `#2a9d8f` (teal)
- **Font:** Inter (Google Fonts)
- **Animations:** Framer Motion

---

## 📦 Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, TypeScript, Vite          |
| Styling  | TailwindCSS 3                       |
| Animation| Framer Motion                       |
| Backend  | Node.js, Express.js                 |
| Database | MySQL 8                             |
| Auth     | JWT (jsonwebtoken) + bcryptjs       |
| Upload   | Multer                              |
| HTTP     | Axios                               |
