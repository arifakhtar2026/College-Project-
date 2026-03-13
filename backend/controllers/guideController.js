const Guide = require('../models/Guide');
const User = require('../models/User');

exports.getAll = async (req, res) => {
  try {
    const { state, specialization } = req.query;
    const query = { status: 'approved' };
    if (state && state !== 'All States') query.state = state;
    if (specialization) query.specializations = { $in: [specialization] };

    const guides = await Guide.find(query).populate('user', 'avatar email');
    res.json({ success: true, data: guides });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getById = async (req, res) => {
  try {
    const guide = await Guide.findById(req.params.id).populate('user', 'name email avatar');
    if (!guide) return res.status(404).json({ success: false, message: 'Guide not found.' });
    res.json({ success: true, data: guide });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.register = async (req, res) => {
  try {
    const existingGuide = await Guide.findOne({ user: req.user._id });
    if (existingGuide) {
      return res.status(400).json({ success: false, message: 'Guide profile already exists.' });
    }

    const guide = await Guide.create({ user: req.user._id, ...req.body });
    await User.findByIdAndUpdate(req.user._id, { role: 'guide' });

    res.status(201).json({ success: true, message: 'Application submitted for review.', data: guide });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

exports.getMyProfile = async (req, res) => {
  try {
    const guide = await Guide.findOne({ user: req.user._id });
    if (!guide) return res.status(404).json({ success: false, message: 'Guide profile not found.' });
    res.json({ success: true, data: guide });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.update = async (req, res) => {
  try {
    const guide = await Guide.findOneAndUpdate({ user: req.user._id }, req.body, { new: true });
    if (!guide) return res.status(404).json({ success: false, message: 'Guide not found.' });
    res.json({ success: true, data: guide });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
