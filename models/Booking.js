const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  bus: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Bus',
    required: true,
  },
  from: { type: String, required: true },
  to: { type: String, required: true },
  fromName: { type: String },
  toName: { type: String },
  journeyDate: { type: String, required: true },
  journeyTime: { type: String, required: true },
  seats: [{ type: Number }],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending',
  },
  paymentStatus: {
    type: String,
    enum: ['unpaid', 'paid', 'refunded'],
    default: 'unpaid',
  },
  paymentMethod: { type: String },
  transactionId: { type: String },
}, { timestamps: true });

// Auto generate bookingId before save
bookingSchema.pre('save', function (next) {
  if (!this.bookingId) {
    this.bookingId = 'TK-' + Date.now().toString(36).toUpperCase();
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
