import mongoose from 'mongoose';
import { db } from './env.js';

export async function connectDB() {
  try {
    await mongoose.connect(db.MONGO_URI!, {
      dbName: db.DB_NAME, 
    });
    console.log('MongoDB (Mongoose) conectado');
  } catch (err) {
    console.error('Error conectando a MongoDB:', err);
    throw err;
  }
}

export function getDB() {
  if (!mongoose.connection.readyState) {
    throw new Error('DB no conectado');
  }
  return mongoose.connection;
}

export async function closeDB() {
  await mongoose.disconnect();
  console.log('MongoDB (Mongoose) desconectado');
}
