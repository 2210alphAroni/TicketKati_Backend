const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  booking: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Booking',
    required: true,
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  amount: { type: Number, required: true },
  method: { type: String },
  transactionId: { type: String },
  sslSessionKey: { type: String },
  status: {
    type: String,
    enum: ['initiated', 'success', 'failed', 'cancelled'],
    default: 'initiated',
  },
  gatewayResponse: { type: Object },
}, { timestamps: true });

module.exports = mongoose.model('Payment', paymentSchema);
