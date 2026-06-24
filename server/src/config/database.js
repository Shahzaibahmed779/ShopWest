import mongoose from 'mongoose';

export async function connectDatabase() {
  const connectionString = process.env.MONGODB_URI;

  if (!connectionString) {
    console.warn('MongoDB connection skipped: MONGODB_URI is not configured.');
    return null;
  }

  const connection = await mongoose.connect(connectionString, {
    serverSelectionTimeoutMS: 5_000,
  });

  console.log(`MongoDB connected: ${connection.connection.host}`);
  return connection;
}

export function getDatabaseStatus() {
  const states = ['disconnected', 'connected', 'connecting', 'disconnecting'];
  return states[mongoose.connection.readyState] ?? 'unknown';
}

