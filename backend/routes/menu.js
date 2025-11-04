const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// GET all menu items with filtering
router.get('/', async (req, res) => {
  try {
    // Set response timeout to prevent hanging
    req.setTimeout(2000);
    
    const { type, description, dateAfter, dateBefore } = req.query;
    
    // Build filter object for MongoDB query
    const filter = {};
    
    // Free-form type filtering (case-insensitive partial match)
    if (type && type.trim()) {
      filter.type = { $regex: type.trim(), $options: 'i' };
    }
    
    // Description filtering (case-insensitive partial match)
    if (description && description.trim()) {
      filter.description = { $regex: description.trim(), $options: 'i' };
    }

    // Date range filtering
    if (dateAfter || dateBefore) {
      filter.dateAdded = {};
      if (dateAfter) {
        filter.dateAdded.$gte = new Date(dateAfter);
      }
      if (dateBefore) {
        filter.dateAdded.$lte = new Date(dateBefore);
      }
    }

    const menuItems = await MenuItem.find(filter)
      .sort({ dateAdded: -1 })
      .limit(15) // Reduced from 20 to 15
      .select('name description type dateAdded photoUrl photoAlt')
      .lean()
      .maxTimeMS(1500); // Add query timeout

    // Add cache headers for better performance
    res.set('Cache-Control', 'public, max-age=15'); // Reduced cache time
    res.json(menuItems);
  } catch (error) {
    console.error('Query error:', error);
    res.status(500).json({ message: 'Error fetching menu items', items: [] });
  }
});

// GET single menu item
router.get('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST new menu item
router.post('/', async (req, res) => {
  try {
    const menuItem = new MenuItem(req.body);
    const savedMenuItem = await menuItem.save();
    res.status(201).json(savedMenuItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// PUT update menu item
router.put('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE menu item
router.delete('/:id', async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndDelete(req.params.id);
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST increment order count
router.post('/:id/order', async (req, res) => {
  try {
    const menuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      { $inc: { orderCount: 1 } },
      { new: true }
    );
    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }
    res.json(menuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
