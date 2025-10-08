const Restaurant = require('../models/Restaurant');
const MenuItem = require('../models/MenuItem');

// @desc    Get all restaurants owned by the logged-in user
// @route   GET /api/owner/restaurants
// @access  Private (Owner only)
const getOwnerRestaurants = async (req, res) => {
  try {
    const restaurants = await Restaurant.find({ owner_id: req.user._id });
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new restaurant
// @route   POST /api/owner/restaurants
// @access  Private (Owner only)
const createRestaurant = async (req, res) => {
  try {
    const { name, description, cuisine, image_url, delivery_time, min_order, is_open } = req.body;

    const restaurant = await Restaurant.create({
      name,
      description,
      cuisine,
      image_url,
      delivery_time,
      min_order,
      is_open,
      owner_id: req.user._id,
      rating: 4.0, // Default rating
    });

    res.status(201).json(restaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a restaurant
// @route   PUT /api/owner/restaurants/:id
// @access  Private (Owner only)
const updateRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ _id: req.params.id, owner_id: req.user._id });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found or you do not have permission' });
    }

    const updatedRestaurant = await Restaurant.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedRestaurant);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a restaurant
// @route   DELETE /api/owner/restaurants/:id
// @access  Private (Owner only)
const deleteRestaurant = async (req, res) => {
  try {
    const restaurant = await Restaurant.findOne({ _id: req.params.id, owner_id: req.user._id });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found or you do not have permission' });
    }

    // Delete all menu items associated with this restaurant
    await MenuItem.deleteMany({ restaurant_id: req.params.id });

    await Restaurant.findByIdAndDelete(req.params.id);

    res.json({ message: 'Restaurant deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a menu item for a restaurant
// @route   POST /api/owner/restaurants/:restaurantId/menu
// @access  Private (Owner only)
const createMenuItem = async (req, res) => {
  try {
    const { restaurantId } = req.params;
    const { name, description, price, category, image_url, is_available } = req.body;

    // Verify the restaurant belongs to the owner
    const restaurant = await Restaurant.findOne({ _id: restaurantId, owner_id: req.user._id });

    if (!restaurant) {
      return res.status(404).json({ message: 'Restaurant not found or you do not have permission' });
    }

    const menuItem = await MenuItem.create({
      restaurant_id: restaurantId,
      name,
      description,
      price,
      category,
      image_url,
      is_available,
    });

    res.status(201).json(menuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a menu item
// @route   PUT /api/owner/menu/:id
// @access  Private (Owner only)
const updateMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant_id');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Verify the restaurant belongs to the owner
    const restaurant = await Restaurant.findOne({ _id: menuItem.restaurant_id, owner_id: req.user._id });

    if (!restaurant) {
      return res.status(403).json({ message: 'You do not have permission to update this menu item' });
    }

    const updatedMenuItem = await MenuItem.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    res.json(updatedMenuItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a menu item
// @route   DELETE /api/owner/menu/:id
// @access  Private (Owner only)
const deleteMenuItem = async (req, res) => {
  try {
    const menuItem = await MenuItem.findById(req.params.id).populate('restaurant_id');

    if (!menuItem) {
      return res.status(404).json({ message: 'Menu item not found' });
    }

    // Verify the restaurant belongs to the owner
    const restaurant = await Restaurant.findOne({ _id: menuItem.restaurant_id, owner_id: req.user._id });

    if (!restaurant) {
      return res.status(403).json({ message: 'You do not have permission to delete this menu item' });
    }

    await MenuItem.findByIdAndDelete(req.params.id);

    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOwnerRestaurants,
  createRestaurant,
  updateRestaurant,
  deleteRestaurant,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
};
