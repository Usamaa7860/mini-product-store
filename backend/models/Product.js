// models/Product.js
import mongoose from 'mongoose';

const schema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    price:       { type: Number, required: true, min: 0 },
    image:       { type: String, required: true },
    description: { type: String, trim: true },
    category:    { type: String, default: 'General' },
    badge:       { type: String, default: null },   // "New" | "Hot" | "Best Seller" | null
  },
  { timestamps: true }
);

export const Product = mongoose.model('Product', schema);
