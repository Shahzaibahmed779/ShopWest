import { Router } from 'express';
import { getDatabaseStatus } from '../config/database.js';

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Shop West API is healthy',
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  });
});

export default router;

