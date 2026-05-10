// controllers/authController.js
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { User } from '../models/User.js';

const sign = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '7d' });

const safeUser = (u) => ({ id: u._id, name: u.name, email: u.email });

export const signup = async (req, res) => {
  const errs = validationResult(req);
  if (!errs.isEmpty())
    return res.status(400).json({ success: false, errors: errs.array().map((e) => e.msg) });

  const { name, email, password } = req.body;

  if (await User.findOne({ email }))
    return res.status(409).json({ success: false, message: 'Email already registered' });

  const user  = await User.create({ name, email, password });
  const token = sign(user._id);
  res.status(201).json({ success: true, token, user: safeUser(user) });
};

export const login = async (req, res) => {
  const errs = validationResult(req);
  if (!errs.isEmpty())
    return res.status(400).json({ success: false, errors: errs.array().map((e) => e.msg) });

  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (!user || !(await user.matchPassword(password)))
    return res.status(401).json({ success: false, message: 'Invalid email or password' });

  const token = sign(user._id);
  res.json({ success: true, token, user: safeUser(user) });
};
