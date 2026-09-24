import express from 'express';
import passport from '../lib/passport.js';
import { googleCallback, getCurrentUser, logout } from '../controllers/auth.controller.js';
import { requireAuth } from '../middleware/auth.middleware.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = express.Router();

// Start Google OAuth flow
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Google redirects back here after login
router.get(
  '/google/callback',
  passport.authenticate('google', { session: true, failureRedirect: '/' }),
  googleCallback
);

// Get currently logged-in user (protected route)
router.get('/me', requireAuth, asyncHandler(getCurrentUser));

// Logout
router.post('/logout', logout);

export default router;