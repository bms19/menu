const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    required: true,
    trim: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  dateAdded: {
    type: Date,
    default: Date.now
  },
  orderCount: {
    type: Number,
    default: 0,
    min: 0
  },
  available: {
    type: Boolean,
    default: true
  },
  photoUrl: {
    type: String,
    trim: true,
    default: null
  },
  photoAlt: {
    type: String,
    trim: true,
    default: function() {
      return `Photo of ${this.name}`;
    }
  }
});

// Add index for photo searches if needed
menuItemSchema.index({ photoUrl: 1 });

module.exports = mongoose.model('MenuItem', menuItemSchema);
