import express from 'express';
import { getNearbyResources, getJurisdictionInfo } from '../controllers/resource.controller.js';
import { asyncHandler } from '../middleware/asyncHandler.js';

const router = express.Router();

router.get('/nearby', asyncHandler(getNearbyResources));
router.get('/jurisdiction', asyncHandler(getJurisdictionInfo));

export default router;