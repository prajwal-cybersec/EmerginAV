import mongoose from 'mongoose';

const jurisdictionSchema = new mongoose.Schema({
  region: {
    type: String,
    required: true,
    index: true
  },
  state: {
    type: String,
    required: true
  },
  country: {
    type: String,
    default: 'India'
  },
  helplines: {
    medical: { type: String, default: '108' },
    police: { type: String, default: '100' },
    fire: { type: String, default: '101' },
    women_helpline: { type: String, default: '1091' },
    child_abuse: { type: String, default: '1098' },
    cybercrime: { type: String, default: '1930' },
    domestic_violence: { type: String, default: '181' },
    disaster: { type: String, default: '1070' },
    anti_poison: { type: String, default: '1800-116-117' },
    railway: { type: String, default: '139' },
    road_accident: { type: String, default: '1073' },
    mental_health: { type: String, default: '1800-599-0019' },
    senior_citizen: { type: String, default: '14567' },
    document_loss: { type: String, default: '100' },
    missing_person: { type: String, default: '1094' },
    generalEmergency: { type: String, default: '112' }
  },
  nearbyStations: [
    {
      name: String,
      type: {
        type: String,
        enum: ['police', 'hospital', 'rescue']
      },
      lat: Number,
      lng: Number,
      address: String,
      phone: String
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Jurisdiction = mongoose.model('Jurisdiction', jurisdictionSchema);

export default Jurisdiction;