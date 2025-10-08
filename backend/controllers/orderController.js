const Order = require('../models/Order');
const CartItem = require('../models/Cart');
const MenuItem = require('../models/MenuItem');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const createOrder = async (req, res) => {
  try {
    const { restaurant_id, delivery_address, items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({ message: 'No items in order' });
    }

    // Calculate total amount
    let total_amount = 0;
    for (const item of items) {
      const menuItem = await MenuItem.findById(item.menu_item_id);
      if (!menuItem) {
        return res.status(404).json({ message: `Menu item ${item.menu_item_id} not found` });
      }
      total_amount += menuItem.price * item.quantity;
    }

    // Create order
    const order = await Order.create({
      user_id: req.user._id,
      restaurant_id,
      items,
      total_amount,
      delivery_address,
    });

    // Clear cart after order
    await CartItem.deleteMany({ user_id: req.user._id });

    const populatedOrder = await Order.findById(order._id)
      .populate('restaurant_id', 'name image_url')
      .populate('items.menu_item_id', 'name');

    res.status(201).json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's orders
// @route   GET /api/orders
// @access  Private
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user_id: req.user._id })
      .populate('restaurant_id', 'name image_url')
      .populate('items.menu_item_id', 'name')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single order
// @route   GET /api/orders/:id
// @access  Private
const getOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    })
      .populate('restaurant_id', 'name image_url')
      .populate('items.menu_item_id', 'name price');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order status (Admin only)
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )
      .populate('restaurant_id', 'name image_url')
      .populate('items.menu_item_id', 'name');

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel order (within 5 minutes)
// @route   PUT /api/orders/:id/cancel
// @access  Private
const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findOne({
      _id: req.params.id,
      user_id: req.user._id,
    });

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if order is already cancelled or delivered
    if (order.status === 'cancelled') {
      return res.status(400).json({ message: 'Order is already cancelled' });
    }

    if (order.status === 'delivered') {
      return res.status(400).json({ message: 'Cannot cancel delivered order' });
    }

    // Check if order is within 5 minutes
    const orderTime = new Date(order.createdAt).getTime();
    const now = Date.now();
    const elapsed = (now - orderTime) / 1000; // seconds

    if (elapsed > 300) { // 5 minutes = 300 seconds
      return res.status(400).json({ message: 'Cancellation period expired. Orders can only be cancelled within 5 minutes.' });
    }

    // Update order status to cancelled
    order.status = 'cancelled';
    await order.save();

    const populatedOrder = await Order.findById(order._id)
      .populate('restaurant_id', 'name image_url')
      .populate('items.menu_item_id', 'name');

    res.json(populatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
  cancelOrder,
};
