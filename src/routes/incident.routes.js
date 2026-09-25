import express from 'express';
import {
  createIncident,
  getIncidentByTrackingId,
  getUserIncidents,
  updateIncidentDetails
} from '../controllers/incident.controller.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { requireAuth, optionalAuth } from '../middleware/auth.middleware.js';

const router = express.Router();

// File a new emergency incident
router.post('/', optionalAuth, asyncHandler(createIncident));

// Get a logged-in user's incident history
router.get('/', requireAuth, asyncHandler(getUserIncidents));

// Get a single incident by its tracking number
router.get('/:trackingId', asyncHandler(getIncidentByTrackingId));

// Update extracted details (victim status, suspect info, stolen assets)
router.patch('/:trackingId', asyncHandler(updateIncidentDetails));

export default router;