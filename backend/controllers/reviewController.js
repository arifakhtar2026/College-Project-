const Review = require('../models/Review');

exports.create = async (req, res) => {
  try {
    const { destinationId, guideId, rating, comment } = req.body;

    const existing = await Review.findOne({ user: req.user._id, destination: destinationId });
    if (existing) {
      return res.status(400).json({ success: false, message: 'You have already reviewed this destination.' });
    }

    const review = await Review.create({
      user: req.user._id,
      destination: destinationId,
      guide: guideId,
      rating,
      comment,
    });

    await review.populate('user', 'name avatar');
    res.status(201).json({ success: true, data: review });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getForDestination = async (req, res) => {
  try {
    const reviews = await Review.find({ destination: req.params.destId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAll = async (req, res) => {
  try {
    const reviews = await Review.find().populate('user', 'name').populate('destination', 'name').sort({ createdAt: -1 });
    res.json({ success: true, data: reviews });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ success: false, message: 'Review not found.' });
    if (review.user.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    await review.deleteOne();
    res.json({ success: true, message: 'Review deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
