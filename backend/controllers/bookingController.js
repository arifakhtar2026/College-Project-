const Booking = require('../models/Booking');
const Destination = require('../models/Destination');
const User = require('../models/User');

// POST /api/bookings
exports.create = async (req, res) => {
  try {
    const { destinationId, guideId, firstName, lastName, email, phone, travelDate, guests, specialRequests, paymentMethod } = req.body;

    const destination = await Destination.findById(destinationId);
    if (!destination) return res.status(404).json({ success: false, message: 'Destination not found.' });

    const basePrice = destination.price * guests;
    const serviceFee = Math.round(basePrice * 0.05);
    const total = basePrice + serviceFee;

    const booking = await Booking.create({
      user: req.user._id,
      destination: destinationId,
      guide: guideId,
      firstName,
      lastName,
      email,
      phone,
      travelDate: new Date(travelDate),
      guests,
      specialRequests,
      pricing: { basePrice, serviceFee, total },
      payment: { method: paymentMethod, status: 'completed' },
      status: 'confirmed',
      ecoImpact: { treesPlanted: 1, carbonOffset: destination.carbonFootprint },
    });

    // Update user's tree count
    await User.findByIdAndUpdate(req.user._id, {
      $inc: { treesPlanted: 1, carbonOffset: destination.carbonFootprint },
    });

    res.status(201).json({
      success: true,
      message: 'Booking confirmed!',
      data: booking,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// GET /api/bookings/my
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate('destination', 'name images state')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/bookings/:id
exports.getById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate('destination user');

    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });

    // Ensure user can only view their own booking (unless admin)
    if (booking.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }

    res.json({ success: true, data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// PUT /api/bookings/:id/cancel
exports.cancel = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) return res.status(404).json({ success: false, message: 'Booking not found.' });
    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized.' });
    }
    if (['cancelled', 'completed'].includes(booking.status)) {
      return res.status(400).json({ success: false, message: `Cannot cancel a ${booking.status} booking.` });
    }

    booking.status = 'cancelled';
    booking.cancellationReason = req.body.reason || 'Cancelled by user';
    await booking.save();

    res.json({ success: true, message: 'Booking cancelled.', data: booking });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/bookings (admin)
exports.getAll = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('user', 'name email')
      .populate('destination', 'name state')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: bookings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
