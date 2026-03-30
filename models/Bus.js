const mongoose = require('mongoose');

const busSchema = new mongoose.Schema({
  name: { type: String, required: true },
  nameBn: { type: String },
  type: { type: String, enum: ['AC', 'Non-AC', 'Sleeper'], required: true },
  color: { type: String, default: '#E8242A' },
  rating: { type: Number, default: 4.0, min: 1, max: 5 },
  totalSeats: { type: Number, required: true, default: 40 },
  perSeatPrice: { type: Number, required: true },
  amenities: [{ type: String }],
  routes: [{ type: String }],
  schedule: [{ type: String }],
  description: { type: String },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Bus', busSchema);
