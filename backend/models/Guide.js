const mongoose = require('mongoose');

const guideSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  state: { type: String, required: true },
  city: { type: String },
  bio: { type: String, required: true },
  avatar: { type: String },
  specializations: [{ type: String }],
  languages: [{ type: String }],
  experience: { type: String },
  pricePerDay: { type: Number, required: true },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  totalBookings: { type: Number, default: 0 },
  totalEarnings: { type: Number, default: 0 },
  idProof: { type: String },
  certifications: { type: String },
  verified: { type: Boolean, default: false },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected', 'suspended'],
    default: 'pending',
  },
  experiences: [{
    title: String,
    category: String,
    description: String,
    price: Number,
    duration: String,
    maxGroupSize: Number,
    images: [String],
    available: { type: Boolean, default: true },
  }],
  availability: [{
    date: Date,
    available: { type: Boolean, default: true },
  }],
}, { timestamps: true });

module.exports = mongoose.model('Guide', guideSchema);
