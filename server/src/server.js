import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT) || 5000;

const server = app.listen(port, () => {
  console.log(`Shop West API listening on http://localhost:${port}`);
});

connectDatabase().catch((error) => {
  console.error(`MongoDB connection failed: ${error.message}`);
  console.warn('The API will stay online so its health status remains available.');
});

function shutdown(signal) {
  console.log(`${signal} received. Closing HTTP server.`);
  server.close(() => process.exit(0));
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

