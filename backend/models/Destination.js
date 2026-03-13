const mongoose = require('mongoose');

const destinationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  state: { type: String, required: true },
  category: { type: String, enum: ['eco', 'cultural', 'wildlife', 'adventure'], required: true },
  subcategory: { type: String },
  description: { type: String, required: true },
  shortDesc: { type: String, maxlength: 200 },
  images: [{ type: String }],
  location: {
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    address: { type: String },
  },
  ecoScore: { type: Number, min: 0, max: 100, default: 70 },
  ecoBreakdown: {
    biodiversity: { type: Number, default: 70 },
    water: { type: Number, default: 70 },
    community: { type: Number, default: 70 },
    emissions: { type: Number, default: 70 },
  },
  rating: { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  price: { type: Number, required: true, min: 0 },
  duration: { type: String },
  carbonFootprint: { type: Number, default: 50 },
  tags: [{ type: String }],
  bestTime: { type: String },
  difficulty: { type: String, enum: ['Easy', 'Moderate', 'Challenging'], default: 'Easy' },
  highlights: [{ type: String }],
  guide: { type: mongoose.Schema.Types.ObjectId, ref: 'Guide' },
  approved: { type: Boolean, default: false },
  featured: { type: Boolean, default: false },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

// Index for text search
destinationSchema.index({ name: 'text', description: 'text', state: 'text', tags: 'text' });
destinationSchema.index({ state: 1, category: 1 });
destinationSchema.index({ ecoScore: -1 });

module.exports = mongoose.model('Destination', destinationSchema);
