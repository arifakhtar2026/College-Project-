const Destination = require('../models/Destination');

// GET /api/destinations
exports.getAll = async (req, res) => {
  try {
    const { q, state, category, minPrice, maxPrice, ecoMin, sort = 'rating', page = 1, limit = 12 } = req.query;

    const query = { approved: true };

    if (q) query.$text = { $search: q };
    if (state && state !== 'All States') query.state = state;
    if (category && category !== 'all') query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = +minPrice;
      if (maxPrice) query.price.$lte = +maxPrice;
    }
    if (ecoMin) query.ecoScore = { $gte: +ecoMin };

    const sortObj = {
      rating: { rating: -1 },
      ecoscore: { ecoScore: -1 },
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      newest: { createdAt: -1 },
    }[sort] || { rating: -1 };

    const skip = (+page - 1) * +limit;
    const total = await Destination.countDocuments(query);
    const destinations = await Destination.find(query)
      .sort(sortObj)
      .skip(skip)
      .limit(+limit)
      .populate('guide', 'name avatar rating');

    res.json({
      success: true,
      data: destinations,
      pagination: { total, page: +page, pages: Math.ceil(total / +limit) },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/destinations/featured
exports.getFeatured = async (req, res) => {
  try {
    const destinations = await Destination.find({ approved: true, featured: true }).limit(6);
    res.json({ success: true, data: destinations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/destinations/:id
exports.getById = async (req, res) => {
  try {
    const destination = await Destination.findById(req.params.id).populate('guide');
    if (!destination) {
      return res.status(404).json({ success: false, message: 'Destination not found.' });
    }
    res.json({ success: true, data: destination });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/destinations (admin/guide)
exports.create = async (req, res) => {
  try {
    const destination = await Destination.create({ ...req.body, createdBy: req.user._id });
    res.status(201).json({ success: true, data: destination });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PUT /api/destinations/:id
exports.update = async (req, res) => {
  try {
    const destination = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!destination) return res.status(404).json({ success: false, message: 'Not found.' });
    res.json({ success: true, data: destination });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /api/destinations/:id
exports.delete = async (req, res) => {
  try {
    await Destination.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Destination deleted.' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/destinations/recommend (AI recommendation)
exports.recommend = async (req, res) => {
  try {
    const { interests = [] } = req.body;

    // AI logic: score destinations based on interest match
    const allDests = await Destination.find({ approved: true });

    const scored = allDests.map(dest => {
      let score = dest.rating * 10;
      const destKeywords = [
        ...dest.tags,
        dest.category,
        dest.subcategory,
        ...dest.highlights || [],
      ].map(k => k?.toLowerCase());

      interests.forEach(interest => {
        if (destKeywords.some(k => k?.includes(interest.toLowerCase()))) {
          score += 15;
        }
      });

      return { dest, score };
    });

    scored.sort((a, b) => b.score - a.score);
    const recommended = scored.slice(0, 6).map(s => s.dest);

    res.json({ success: true, data: recommended });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
