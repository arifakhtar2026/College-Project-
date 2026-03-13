const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  destination: { type: mongoose.Schema.Types.ObjectId, ref: 'Destination' },
  guide: { type: mongoose.Schema.Types.ObjectId, ref: 'Guide' },
  booking: { type: mongoose.Schema.Types.ObjectId, ref: 'Booking' },
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true, maxlength: 1000 },
  images: [{ type: String }],
  helpful: { type: Number, default: 0 },
  helpfulVotes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
}, { timestamps: true });

// Prevent duplicate reviews per user per destination
reviewSchema.index({ user: 1, destination: 1 }, { unique: true, sparse: true });

// Update destination rating after review
reviewSchema.post('save', async function () {
  const Destination = require('./Destination');
  const Review = mongoose.model('Review');

  if (this.destination) {
    const stats = await Review.aggregate([
      { $match: { destination: this.destination } },
      { $group: { _id: '$destination', avgRating: { $avg: '$rating' }, count: { $sum: 1 } } },
    ]);

    if (stats.length > 0) {
      await Destination.findByIdAndUpdate(this.destination, {
        rating: Math.round(stats[0].avgRating * 10) / 10,
        reviewCount: stats[0].count,
      });
    }
  }
});

module.exports = mongoose.model('Review', reviewSchema);
