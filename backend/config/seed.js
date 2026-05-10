// config/seed.js  –  run with:  npm run seed
import 'dotenv/config';
import mongoose from 'mongoose';
import { Product } from '../models/Product.js';

const products = [
  {
    name: 'Wireless Noise-Cancelling Headphones',
    price: 149.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600',
    description: 'Premium 30-hour ANC headphones with aptX lossless audio.',
    category: 'Electronics',
    badge: 'Best Seller',
  },
  {
    name: 'Slim Leather Bifold Wallet',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600',
    description: 'Full-grain leather, RFID blocking, fits 8 cards + cash.',
    category: 'Accessories',
    badge: 'New',
  },
  {
    name: 'Insulated Steel Water Bottle',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600',
    description: 'Triple-wall vacuum keeps drinks cold 36h, hot 18h.',
    category: 'Lifestyle',
    badge: null,
  },
  {
    name: 'RGB Mechanical Keyboard',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=600',
    description: 'Tactile brown switches, per-key RGB, USB-C detachable cable.',
    category: 'Electronics',
    badge: 'Hot',
  },
  {
    name: 'Ceramic Pour-Over Coffee Set',
    price: 54.99,
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600',
    description: 'Handthrown dripper + carafe. Includes 40 unbleached filters.',
    category: 'Kitchen',
    badge: null,
  },
  {
    name: 'Minimalist Desk Lamp',
    price: 64.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600',
    description: 'Touch-dimming, 3 colour temps, USB-A charging port built-in.',
    category: 'Home',
    badge: 'New',
  },
];

await mongoose.connect(process.env.MONGODB_URI);
await Product.deleteMany({});
await Product.insertMany(products);
console.log(`🌱  Seeded ${products.length} products`);
process.exit(0);
