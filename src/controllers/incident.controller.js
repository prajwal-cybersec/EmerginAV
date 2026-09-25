import Incident from '../models/Incident.js';
import Jurisdiction from '../models/Jurisdiction.js';
import { parseEmergencyContext } from '../lib/gemini.js';
import { generateTrackingNumber } from '../utils/generateTrackingNumber.js';

// PATCH /api/incidents/:trackingId
// Allows the user to fill in or update extracted detail fields
export async function updateIncidentDetails(req, res) {
  const { trackingId } = req.params;
  const { victimStatus, suspectInfo, stolenAssets } = req.body;

  const update = {};
  if (victimStatus !== undefined) update['extractedDetails.victimStatus'] = victimStatus;
  if (suspectInfo !== undefined) update['extractedDetails.suspectInfo'] = suspectInfo;
  if (stolenAssets !== undefined) update['extractedDetails.stolenAssets'] = stolenAssets;

  const incident = await Incident.findOneAndUpdate(
    { trackingNumber: trackingId },
    { $set: update },
    { new: true }
  ).lean();

  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  res.json({ incident });
}

// POST /api/incidents
// Receives the user's emergency narrative, classifies it via AI (with fallback),
// saves it to MongoDB, and returns the full incident record.
export async function createIncident(req, res) {
  const { rawDescription, location, language = 'en' } = req.body;

  if (!rawDescription || rawDescription.trim().length === 0) {
    return res.status(400).json({ error: 'rawDescription is required' });
  }

  // Step 1: Classify using Gemini AI (auto-falls back internally if it fails)
  const aiResult = await parseEmergencyContext(rawDescription, language);

  // Step 2: Look up the assigned helpline for this category/region
  let assignedHelpline = '112'; // default national emergency number
  const jurisdiction = await Jurisdiction.findOne({}).lean();
  if (jurisdiction && jurisdiction.helplines) {
    assignedHelpline = jurisdiction.helplines[aiResult.category] || jurisdiction.helplines.generalEmergency;
  }

  // Step 3: Create and save the incident
  const incident = await Incident.create({
    userId: req.user ? req.user._id : null,
    trackingNumber: generateTrackingNumber(),
    rawDescription,
    category: aiResult.category,
    urgencyScore: aiResult.urgencyScore,
    extractedDetails: aiResult.extractedDetails || {},
    assignedHelpline,
    actionSteps: aiResult.actionSteps || [],
    location: location || {},
    status: 'filed',
    language
  });

  res.status(201).json({ incident });
}

// GET /api/incidents/:trackingId
// Fetch a single incident by its tracking number
export async function getIncidentByTrackingId(req, res) {
  const { trackingId } = req.params;

  const incident = await Incident.findOne({ trackingNumber: trackingId }).lean();

  if (!incident) {
    return res.status(404).json({ error: 'Incident not found' });
  }

  res.json({ incident });
}

// GET /api/incidents (for a logged-in user's case history)
export async function getUserIncidents(req, res) {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required' });
  }

  const incidents = await Incident.find({ userId: req.user._id })
    .select('-__v')
    .sort({ createdAt: -1 })
    .lean();

  res.json({ incidents });
}