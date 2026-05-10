// config/db.js
import mongoose from 'mongoose';

export const connectDB = async () => {
  const conn = await mongoose.connect(process.env.MONGODB_URI);
  console.log(`✅  MongoDB → ${conn.connection.host}`);
};
