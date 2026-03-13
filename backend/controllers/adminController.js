const User = require('../models/User');
const Guide = require('../models/Guide');
const Destination = require('../models/Destination');
const Booking = require('../models/Booking');
const Review = require('../models/Review');

exports.getDashboard = async (req, res) => {
  try {
    const [totalUsers, totalGuides, totalDestinations, totalBookings, totalRevenue] = await Promise.all([
      User.countDocuments(),
      Guide.countDocuments({ status: 'approved' }),
      Destination.countDocuments({ approved: true }),
      Booking.countDocuments(),
      Booking.aggregate([{ $group: { _id: null, total: { $sum: '$pricing.total' } } }]),
    ]);

    // Monthly bookings for chart
    const monthlyBookings = await Booking.aggregate([
      { $group: { _id: { month: { $month: '$createdAt' }, year: { $year: '$createdAt' } }, count: { $sum: 1 } } },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      { $limit: 12 },
    ]);

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalGuides,
          totalDestinations,
          totalBookings,
          totalRevenue: totalRevenue[0]?.total || 0,
          treesPlanted: totalBookings,
        },
        monthlyBookings,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, { isActive: false });
    res.json({ success: true, message: 'User deactivated.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getGuides = async (req, res) => {
  try {
    const guides = await Guide.find().populate('user', 'name email avatar').sort({ createdAt: -1 });
    res.json({ success: true, data: guides });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.approveGuide = async (req, res) => {
  try {
    const guide = await Guide.findByIdAndUpdate(req.params.id, { status: 'approved', verified: true }, { new: true });
    if (!guide) return res.status(404).json({ success: false, message: 'Guide not found.' });
    res.json({ success: true, message: 'Guide approved.', data: guide });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.rejectGuide = async (req, res) => {
  try {
    const guide = await Guide.findByIdAndUpdate(req.params.id, { status: 'rejected' }, { new: true });
    res.json({ success: true, message: 'Guide rejected.', data: guide });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getDestinations = async (req, res) => {
  try {
    const destinations = await Destination.find().sort({ createdAt: -1 });
    res.json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.approveDestination = async (req, res) => {
  try {
    const dest = await Destination.findByIdAndUpdate(req.params.id, { approved: true }, { new: true });
    if (!dest) return res.status(404).json({ success: false, message: 'Destination not found.' });
    res.json({ success: true, message: 'Destination approved.', data: dest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
