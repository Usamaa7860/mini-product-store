// routes/authRoutes.js
import { Router } from 'express';
import { body }   from 'express-validator';
import { signup, login } from '../controllers/authController.js';

const router = Router();

router.post('/signup',
  [
    body('name').trim().notEmpty().isLength({ min: 2 }),
    body('email').trim().isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
  ],
  signup
);

router.post('/login',
  [
    body('email').trim().isEmail().normalizeEmail(),
    body('password').notEmpty(),
  ],
  login
);

export default router;
