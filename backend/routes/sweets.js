const express = require('express');
const Sweet = require('../models/Sweet');
const { auth, adminAuth } = require('../middleware/auth');
const router = express.Router();

// All routes require authentication
router.use(auth);

// Get all sweets
router.get('/', async (req, res) => {
  try {
    const sweets = await Sweet.find().sort({ createdAt: -1 });
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Search sweets
router.get('/search', async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    const query = {};

    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }
    if (category) {
      query.category = { $regex: category, $options: 'i' };
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const sweets = await Sweet.find(query).sort({ createdAt: -1 });
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add new sweet (Admin only)
router.post('/', adminAuth, async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;

    if (!name || !category || price === undefined || quantity === undefined) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    const sweet = new Sweet({ name, category, price, quantity });
    await sweet.save();
    res.status(201).json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update sweet
router.put('/:id', async (req, res) => {
  try {
    const { name, category, price, quantity } = req.body;
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    // Only admin can update
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin only.' });
    }

    if (name) sweet.name = name;
    if (category) sweet.category = category;
    if (price !== undefined) sweet.price = price;
    if (quantity !== undefined) sweet.quantity = quantity;

    await sweet.save();
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete sweet (Admin only)
router.delete('/:id', adminAuth, async (req, res) => {
  try {
    const sweet = await Sweet.findByIdAndDelete(req.params.id);
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Purchase sweet
router.post('/:id/purchase', async (req, res) => {
  try {
    const { quantity: purchaseQuantity = 1 } = req.body;
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    if (sweet.quantity < purchaseQuantity) {
      return res.status(400).json({ message: 'Insufficient quantity in stock' });
    }

    sweet.quantity -= purchaseQuantity;
    await sweet.save();
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Restock sweet (Admin only)
router.post('/:id/restock', adminAuth, async (req, res) => {
  try {
    const { quantity: restockQuantity } = req.body;
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }

    if (!restockQuantity || restockQuantity <= 0) {
      return res.status(400).json({ message: 'Please provide a valid restock quantity' });
    }

    sweet.quantity += restockQuantity;
    await sweet.save();
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

