import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null,
    index: true
  },
  trackingNumber: {
    type: String,
    unique: true,
    required: true
  },
  rawDescription: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: [
      'medical', 'police', 'fire', 'women_helpline', 'child_abuse',
      'cybercrime', 'domestic_violence', 'disaster', 'anti_poison',
      'railway', 'road_accident', 'mental_health', 'senior_citizen',
      'document_loss', 'missing_person', 'other'
    ],
    required: true,
    index: true
  },
  urgencyScore: {
    type: String,
    enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'],
    required: true
  },
  extractedDetails: {
    suspectInfo: { type: String, default: '' },
    stolenAssets: { type: String, default: '' },
    victimStatus: { type: String, default: '' }
  },
  assignedHelpline: {
    type: String,
    default: ''
  },
  actionSteps: {
    type: [String],
    default: []
  },
  location: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
    address: { type: String, default: '' }
  },
  status: {
    type: String,
    enum: ['filed', 'reviewing', 'dispatched', 'resolved'],
    default: 'filed'
  },
  language: {
    type: String,
    default: 'en'
  },
  createdAt: {
    type: Date,
    default: Date.now,
    index: true
  }
});

const Incident = mongoose.model('Incident', incidentSchema);

export default Incident;