const express = require('express');
const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

// Auth routes
const authCtrl = require('../controllers/authController');
router.post('/auth/register', authCtrl.register);
router.post('/auth/login', authCtrl.login);
router.get('/auth/profile', protect, authCtrl.getProfile);
router.put('/auth/profile', protect, authCtrl.updateProfile);

// Destination routes
const destCtrl = require('../controllers/destinationController');
router.get('/destinations', destCtrl.getAll);
router.get('/destinations/featured', destCtrl.getFeatured);
router.post('/destinations/recommend', destCtrl.recommend);
router.get('/destinations/:id', destCtrl.getById);
router.post('/destinations', protect, authorize('admin', 'guide'), destCtrl.create);
router.put('/destinations/:id', protect, authorize('admin'), destCtrl.update);
router.delete('/destinations/:id', protect, authorize('admin'), destCtrl.delete);

// Booking routes
const bookCtrl = require('../controllers/bookingController');
router.post('/bookings', protect, bookCtrl.create);
router.get('/bookings/my', protect, bookCtrl.getMyBookings);
router.get('/bookings/:id', protect, bookCtrl.getById);
router.put('/bookings/:id/cancel', protect, bookCtrl.cancel);
router.get('/bookings', protect, authorize('admin'), bookCtrl.getAll);

// Guide routes
const guideCtrl = require('../controllers/guideController');
router.get('/guides', guideCtrl.getAll);
router.get('/guides/me', protect, guideCtrl.getMyProfile);
router.get('/guides/:id', guideCtrl.getById);
router.post('/guides/register', protect, guideCtrl.register);
router.put('/guides/profile', protect, authorize('guide'), guideCtrl.update);

// Review routes
const reviewCtrl = require('../controllers/reviewController');
router.post('/reviews', protect, reviewCtrl.create);
router.get('/reviews/destination/:destId', reviewCtrl.getForDestination);
router.get('/reviews', protect, authorize('admin'), reviewCtrl.getAll);
router.delete('/reviews/:id', protect, reviewCtrl.delete);

// Wishlist routes
router.post('/wishlist', protect, async (req, res) => {
  const User = require('../models/User');
  const { destinationId } = req.body;
  await User.findByIdAndUpdate(req.user._id, { $addToSet: { wishlist: destinationId } });
  res.json({ success: true, message: 'Added to wishlist' });
});
router.delete('/wishlist/:destId', protect, async (req, res) => {
  const User = require('../models/User');
  await User.findByIdAndUpdate(req.user._id, { $pull: { wishlist: req.params.destId } });
  res.json({ success: true, message: 'Removed from wishlist' });
});
router.get('/wishlist', protect, async (req, res) => {
  const User = require('../models/User');
  const user = await User.findById(req.user._id).populate('wishlist', 'name images state rating price ecoScore');
  res.json({ success: true, data: user.wishlist });
});

// Admin routes
const adminCtrl = require('../controllers/adminController');
router.get('/admin/dashboard', protect, authorize('admin'), adminCtrl.getDashboard);
router.get('/admin/users', protect, authorize('admin'), adminCtrl.getUsers);
router.delete('/admin/users/:id', protect, authorize('admin'), adminCtrl.deleteUser);
router.get('/admin/guides', protect, authorize('admin'), adminCtrl.getGuides);
router.put('/admin/guides/:id/approve', protect, authorize('admin'), adminCtrl.approveGuide);
router.put('/admin/guides/:id/reject', protect, authorize('admin'), adminCtrl.rejectGuide);
router.get('/admin/destinations', protect, authorize('admin'), adminCtrl.getDestinations);
router.put('/admin/destinations/:id/approve', protect, authorize('admin'), adminCtrl.approveDestination);

module.exports = router;
