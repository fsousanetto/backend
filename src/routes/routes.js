import express from 'express';
import userRoutes from './userRoutes.js';
import transactionRoutes from './transactionRoutes.js';
import categoriesRoutes from './categoriesRoutes.js';
import authRoutes from './authRoutes.js';
import authMiddleware from '../middlewares/authMiddleware.js';
import walletRoutes from './walletRoutes.js';
import profileRoutes from './profileRoutes.js';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/transactions', authMiddleware, transactionRoutes);
router.use('/categories', authMiddleware, categoriesRoutes);
router.use('/wallet', authMiddleware, walletRoutes);
router.use('/profile', authMiddleware, profileRoutes);

export default router;