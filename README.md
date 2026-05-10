# 🛍 Mini Product Store v2

A full-stack MERN app rebuilt with the **latest 2025 tech stack**.

## Tech Stack

| Layer      | Technology                                                    |
|------------|---------------------------------------------------------------|
| Frontend   | **React 19**, **Vite 6**, **Tailwind CSS v4**, React Router v7 |
| Animations | Framer Motion 11                                              |
| HTTP       | Axios 1.7 with JWT interceptor                               |
| SEO        | React Helmet Async                                            |
| Backend    | **Node.js 22** (ESM), Express 4, `node --watch` (no nodemon) |
| Database   | MongoDB 7 + Mongoose 8                                       |
| Auth       | JWT + bcrypt, express-validator                               |

---

## Folder Structure

```
mini-product-store-v2/
├── backend/
│   ├── config/
│   │   ├── db.js           # Mongoose connection
│   │   └── seed.js         # Seeds 6 products
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── productRoutes.js
│   ├── .env
│   ├── package.json        # "type": "module" – full ESM
│   └── server.js
│
├── frontend/
│   ├── index.html
│   ├── vite.config.js      # Vite 6 + Tailwind v4 plugin
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductSkeleton.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── hooks/
│   │   │   └── useProducts.js
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css       # Tailwind v4 @theme tokens + custom CSS
│   └── package.json
│
├── package.json            # Root scripts with concurrently
└── README.md
```

---

## Prerequisites

- **Node.js v22+** → https://nodejs.org (download LTS)
  - Check: `node -v` (must be ≥ 22)
- **MongoDB** running locally → https://www.mongodb.com/try/download/community
  - Or use free MongoDB Atlas cloud → https://cloud.mongodb.com

---

## Quick Start (Windows CMD)

### Step 1 — Install dependencies

```cmd
cd mini-product-store-v2

cd backend
npm install

cd ..\frontend
npm install

cd ..
```

### Step 2 — Seed the database

```cmd
cd backend
npm run seed
```

You should see: `🌱 Seeded 6 products`

### Step 3 — Run the app (two terminals)

**Terminal 1 – Backend:**
```cmd
cd backend
npm run dev
```
> ✅ API ready → http://localhost:5000

**Terminal 2 – Frontend:**
```cmd
cd frontend
npm run dev
```
> ✅ Vite dev server → http://localhost:5173

### Step 4 — Open browser

| Page        | URL                          |
|-------------|------------------------------|
| 🏠 Home     | http://localhost:5173        |
| 🔐 Login    | http://localhost:5173/login  |
| ✨ Sign Up  | http://localhost:5173/signup |
| 📬 Contact  | http://localhost:5173/contact|
| 🔌 API      | http://localhost:5000/api/products |

---

## API Endpoints

| Method | Endpoint              | Auth | Description        |
|--------|-----------------------|------|--------------------|
| POST   | /api/auth/signup      | ❌   | Register user      |
| POST   | /api/auth/login       | ❌   | Login → JWT token  |
| GET    | /api/products         | ❌   | All products       |
| GET    | /api/products/:id     | ❌   | Single product     |

---

## Using MongoDB Atlas (Cloud)

Open `backend/.env` and replace the URI:

```env
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/mini-product-store
```

---

## Key Upgrades Over v1

| Feature               | v1 (old)              | v2 (this)               |
|-----------------------|-----------------------|-------------------------|
| Build tool            | Create React App      | **Vite 6** (10× faster) |
| CSS                   | Plain CSS files       | **Tailwind CSS v4**     |
| React version         | React 18              | **React 19**            |
| Router                | React Router v6       | **React Router v7**     |
| Backend modules       | CommonJS (require)    | **ES Modules (import)** |
| Dev server watch      | nodemon               | **node --watch** (built-in) |
| Skeletons             | Spinner only          | **Shimmer skeletons**   |
| Product features      | Basic cards           | Badge + category filter |
| 404 page              | Inline JSX            | **Dedicated page**      |
