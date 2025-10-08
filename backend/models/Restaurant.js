const mongoose = require('mongoose');

const restaurantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a restaurant name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
  },
  image_url: {
    type: String,
    default: '/placeholder.svg',
  },
  cuisine: {
    type: String,
    required: [true, 'Please add cuisine type'],
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  delivery_time: {
    type: String,
    required: [true, 'Please add delivery time'],
  },
  min_order: {
    type: Number,
    default: 0,
  },
  is_open: {
    type: Boolean,
    default: true,
  },
  owner_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: false, // Optional for backward compatibility with existing data
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Restaurant', restaurantSchema);
