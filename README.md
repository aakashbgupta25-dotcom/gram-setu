# GramSetu — From Village to Global Market

A full-stack product-to-market enablement platform connecting rural entrepreneurs, farmers, and artisans in Maharashtra with national and global markets.

$$\text{PRODUCT} \longrightarrow \text{BRAND} \longrightarrow \text{TRUST} \longrightarrow \text{LOGISTICS} \longrightarrow \text{MARKET}$$

---

## Technical Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, Lucide Icons, React Router v6
- **Backend**: Node.js, Express, TypeScript, Prisma ORM
- **Database**: SQLite (via Prisma ORM, swappable to PostgreSQL)
- **Security**: JWT Auth, bcrypt password hashing, RBAC, IDOR resource ownership checks, Audit Logging, Rate Limiting, Helmet headers
- **AI Integration**: Backend Branding Service supporting Gemini API with offline contextual fallback (English & Marathi support)
- **Verification & QR**: Dynamic QR Code Certificate generator (`qrcode.react`) linking to `/verify/:qrId`

---

## Directory Structure

```text
gram doc/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      # Prisma schema (10 entities)
│   │   └── seed.ts            # Seed script with demo data
│   ├── src/
│   │   ├── config/            # Environment settings
│   │   ├── controllers/       # API controllers (Auth, Products, AI, Verify, Orders, Logistics, Admin)
│   │   ├── middleware/        # JWT Auth, RBAC, Error Handling
│   │   ├── routes/            # Express router modules
│   │   ├── services/          # Business logic & Audit logging
│   │   └── server.ts          # Express application entry
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/        # RoleDemoBar, Navbar, Footer, AuthModal
│   │   ├── context/           # AuthContext, LanguageContext (English/Marathi)
│   │   ├── pages/             # HomePage, Marketplace, Detail, Studio, QR, Cart, Logistics, Admin
│   │   ├── types/             # TypeScript interface definitions
│   │   ├── App.tsx
│   │   └── main.tsx
│   └── package.json
└── README.md
```

---

## Quick Setup & Running Locally

### 1. Backend Setup
```bash
cd backend
npm install
npx prisma db push
npm run db:seed
npm run build
npm run start
```
*Backend runs on `http://localhost:5000` (Health Check: `http://localhost:5000/api/health`)*

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs on `http://localhost:5173`*

---

## Demo Credentials

| Role | Email | Password | Persona |
|---|---|---|---|
| `ADMIN` | `admin@gramsetu.in` | `Password123!` | Dr. Anil Deshmukh (Verification Lead) |
| `ENTREPRENEUR` | `savita@gramsetu.in` | `Password123!` | Savita Gaikwad (Mahabaleshwar Strawberry Preserve) |
| `ENTREPRENEUR` | `ramesh@gramsetu.in` | `Password123!` | Ramesh Chaugule (Kolhapuri Leather Crafts) |
| `LOGISTICS` | `logistics@gramsetu.in` | `Password123!` | MahaRural Logistics (Shri. Ganesh Transport) |
| `CUSTOMER` | `rahul@gmail.com` | `Password123!` | Rahul Sharma (Pune) |

*Note: Use the top **Demo Mode** bar on the web app to switch between roles instantly!*
