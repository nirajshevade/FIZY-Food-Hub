const CartItem = require('../models/Cart');
const MenuItem = require('../models/MenuItem');

// @desc    Get user's cart items
// @route   GET /api/cart
// @access  Private
const getCartItems = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ user_id: req.user._id })
      .populate('menu_item_id')
      .populate('restaurant_id', 'name');

    res.json(cartItems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add item to cart
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
  try {
    const { menu_item_id, restaurant_id, quantity } = req.body;

    // Check if item already exists in cart
    const existingItem = await CartItem.findOne({
      user_id: req.user._id,
      menu_item_id,
    });

    if (existingItem) {
      // Update quantity
      existingItem.quantity += quantity || 1;
      await existingItem.save();
      
      const updatedItem = await CartItem.findById(existingItem._id)
        .populate('menu_item_id')
        .populate('restaurant_id', 'name');
      
      return res.json(updatedItem);
    }

    // Create new cart item
    const cartItem = await CartItem.create({
      user_id: req.user._id,
      menu_item_id,
      restaurant_id,
      quantity: quantity || 1,
    });

    const populatedItem = await CartItem.findById(cartItem._id)
      .populate('menu_item_id')
      .populate('restaurant_id', 'name');

    res.status(201).json(populatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update cart item quantity
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;

    const cartItem = await CartItem.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    cartItem.quantity = quantity;
    await cartItem.save();

    const updatedItem = await CartItem.findById(cartItem._id)
      .populate('menu_item_id')
      .populate('restaurant_id', 'name');

    res.json(updatedItem);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeFromCart = async (req, res) => {
  try {
    const cartItem = await CartItem.findOneAndDelete({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!cartItem) {
      return res.status(404).json({ message: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Clear user's cart
// @route   DELETE /api/cart
// @access  Private
const clearCart = async (req, res) => {
  try {
    await CartItem.deleteMany({ user_id: req.user._id });
    res.json({ message: 'Cart cleared' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get cart count
// @route   GET /api/cart/count
// @access  Private
const getCartCount = async (req, res) => {
  try {
    const cartItems = await CartItem.find({ user_id: req.user._id });
    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    res.json({ count });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getCartItems,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart,
  getCartCount,
};
