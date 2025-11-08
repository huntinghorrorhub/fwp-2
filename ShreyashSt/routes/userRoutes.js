const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const userController = require('../controllers/userController');

// Get user profile
router.get('/me', protect, userController.getUserProfile);

// Update user profile
router.put('/me', protect, userController.updateProfile);

// Update user password
router.put('/password', protect, userController.updatePassword);

// Get all users (admin only)
router.get('/', protect, authorize('admin'), userController.getAllUsers);

// Get single user (admin only)
router.get('/:id', protect, authorize('admin'), userController.getUserById);

// Update user (admin only)
router.put('/:id', protect, authorize('admin'), userController.updateUser);

// Delete user (admin only)
router.delete('/:id', protect, authorize('admin'), userController.deleteUser);

module.exports = router;
