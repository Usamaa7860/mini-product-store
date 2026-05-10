// ─────────────────────────────────────────────────────────
//  server.js  –  Express entry point  (ES Modules, Node 22+)
// ─────────────────────────────────────────────────────────
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes    from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';

await connectDB();

const app = express();

// ── Middleware ────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ── Routes ────────────────────────────────────────────────
app.use('/api/auth',     authRoutes);
app.use('/api/products', productRoutes);

// ── Health check ──────────────────────────────────────────
app.get('/', (_req, res) =>
  res.json({ ok: true, message: 'Mini Product Store API v2 🚀' })
);

// ── 404 ───────────────────────────────────────────────────
app.use((_req, res) =>
  res.status(404).json({ success: false, message: 'Route not found' })
);

// ── Global error handler ──────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('❌', err.message);
  res.status(err.status ?? 500).json({ success: false, message: err.message });
});

const PORT = process.env.PORT ?? 5000;
app.listen(PORT, () => console.log(`✅  API ready → http://localhost:${PORT}`));
