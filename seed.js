import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Jurisdiction from './src/models/Jurisdiction.js';

dotenv.config();

const sampleData = {
  region: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  helplines: {
    medical: '108',
    police: '100',
    cybercrime: '1930',
    domestic_violence: '181',
    disaster: '108',
    generalEmergency: '112'
  },
  nearbyStations: [
    {
      name: 'Cubbon Park Police Station',
      type: 'police',
      lat: 12.9763,
      lng: 77.5929,
      address: 'Kasturba Road, Bengaluru',
      phone: '100'
    },
    {
      name: 'Victoria Hospital',
      type: 'hospital',
      lat: 12.9634,
      lng: 77.5747,
      address: 'Fort, Bengaluru',
      phone: '108'
    },
    {
      name: 'MS Ramaiah Memorial Hospital',
      type: 'hospital',
      lat: 13.0298,
      lng: 77.5657,
      address: 'MSRIT Post, Bengaluru',
      phone: '108'
    },
    {
      name: 'Halasuru Police Station',
      type: 'police',
      lat: 12.9789,
      lng: 77.6183,
      address: 'Halasuru, Bengaluru',
      phone: '100'
    },
    {
      name: 'Bengaluru Fire & Rescue Station',
      type: 'rescue',
      lat: 12.9716,
      lng: 77.5946,
      address: 'Central Bengaluru',
      phone: '101'
    }
  ]
};

mongoose.connect(process.env.MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB, seeding data...');

    await Jurisdiction.deleteMany({}); // clear old data first
    await Jurisdiction.create(sampleData);

    console.log('Seed data inserted successfully!');
    process.exit(0);
  })
  .catch((err) => {
    console.error('Seeding failed:', err.message);
    process.exit(1);
  });