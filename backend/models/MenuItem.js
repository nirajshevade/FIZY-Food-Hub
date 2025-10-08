const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  restaurant_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Restaurant',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Please add item name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add description'],
  },
  price: {
    type: Number,
    required: [true, 'Please add price'],
    min: 0,
  },
  image_url: {
    type: String,
    default: '/placeholder.svg',
  },
  category: {
    type: String,
    default: 'Main Course',
  },
  is_available: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
