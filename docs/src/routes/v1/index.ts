import express from 'express';
import docsRoute from './docs.route';

const router = express.Router();

// API documentation route - always available
router.use('/docs', docsRoute);

export default router;
