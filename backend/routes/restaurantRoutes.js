const express = require('express');
const router = express.Router();
const {
  getRestaurants,
  getRestaurant,
  getMenuItems,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
} = require('../controllers/restaurantController');
const { protect } = require('../middleware/auth');

router.get('/', getRestaurants);
router.get('/:id', getRestaurant);
router.get('/:id/menu', getMenuItems);

// Admin routes (add admin middleware if needed)
router.post('/', protect, createRestaurant);
router.put('/:id', protect, updateRestaurant);
router.delete('/:id', protect, deleteRestaurant);

module.exports = router;
