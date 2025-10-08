const express = require('express');
const router = express.Router();
const {
  getOwnerRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require('../controllers/ownerController');
const { protect, ownerOnly } = require('../middleware/auth');

// Restaurant routes
router.get('/restaurants', protect, ownerOnly, getOwnerRestaurants);
router.post('/restaurants', protect, ownerOnly, createRestaurant);
router.put('/restaurants/:id', protect, ownerOnly, updateRestaurant);
router.delete('/restaurants/:id', protect, ownerOnly, deleteRestaurant);

// Menu item routes
router.post('/restaurants/:restaurantId/menu', protect, ownerOnly, createMenuItem);
router.put('/menu/:id', protect, ownerOnly, updateMenuItem);
router.delete('/menu/:id', protect, ownerOnly, deleteMenuItem);

module.exports = router;
