
const express = require('express');
const router = express.Router();

const {
  addToCart,
  getCart,
  getCartItemById,
  updateCartItem,
  removeCartItem,
  clearCart
} = require('../controllers/cartController');

const { authenticateToken } = require('../middlewares/authenticateToken');

// Add item to cart
router.post('/', authenticateToken, addToCart);

// Get logged-in user's cart
router.get('/', authenticateToken, getCart);

// Get a particular cart item
router.get('/:id', authenticateToken, getCartItemById);

// Update cart item quantity
router.put('/:id', authenticateToken, updateCartItem);

// Remove an item from cart
router.delete('/:id', authenticateToken, removeCartItem);

// Clear entire cart
router.delete('/', authenticateToken, clearCart);

module.exports = router;
