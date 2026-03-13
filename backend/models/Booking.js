const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
  guide: { type: mongoose.Schema.Types.ObjectId, ref: 'Guide' },
  experience: {
    title: String,
    duration: String,
  },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  travelDate: { type: Date, required: true },
  guests: { type: Number, required: true, min: 1, max: 30 },
  specialRequests: { type: String },
  pricing: {
    basePrice: { type: Number, required: true },
    serviceFee: { type: Number, required: true },
    total: { type: Number, required: true },
  },
  payment: {
    method: { type: String, enum: ['upi', 'card', 'netbanking', 'wallet'], required: true },
    status: { type: String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'completed' },
    transactionId: { type: String },
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'completed', 'cancelled'],
    default: 'confirmed',
  },
  ecoImpact: {
    treesPlanted: { type: Number, default: 1 },
    carbonOffset: { type: Number, default: 0 },
  },
  bookingId: {
    type: String,
    unique: true,
  },
  cancellationReason: { type: String },
}, { timestamps: true });

// Auto-generate booking ID
bookingSchema.pre('save', function (next) {
  if (!this.bookingId) {
    this.bookingId = `VY${Date.now().toString().slice(-8)}`;
  }
  next();
});

module.exports = mongoose.model('Booking', bookingSchema);
