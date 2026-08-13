const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

// @desc    Update user profile (Mobile number and/or Password)
// @route   PUT /api/user/update-profile
// @access  Private
router.put('/update-profile', protect, async (req, res) => {
  const { mobile, currentPassword, newPassword } = req.body;

  try {
    // Find user in database (including password for verification)
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    let updated = false;

    // Handle Mobile update
    if (mobile && mobile !== user.mobile) {
      // Validate mobile format
      if (!/^01\d{9}$/.test(mobile)) {
        return res.status(400).json({ success: false, message: 'Mobile must be an 11-digit Bangladeshi number starting with 01' });
      }

      // Check if mobile already taken by someone else
      const mobileExists = await User.findOne({ mobile });
      if (mobileExists) {
        return res.status(400).json({ success: false, message: 'Mobile number is already registered by another user' });
      }

      user.mobile = mobile;
      updated = true;
    }

    // Handle Password update
    if (newPassword) {
      if (!currentPassword) {
        return res.status(400).json({ success: false, message: 'Please provide your current password to set a new password' });
      }

      if (newPassword.length < 6) {
        return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
      }

      // Verify current password
      const isMatch = await user.matchPassword(currentPassword);
      if (!isMatch) {
        return res.status(400).json({ success: false, message: 'Current password is incorrect' });
      }

      user.password = newPassword;
      updated = true;
    }

    if (!updated && !req.body.name) {
      return res.status(400).json({ success: false, message: 'No changes provided' });
    }

    // If they tried to update name, reject/ignore it and warn them
    if (req.body.name && req.body.name !== user.name) {
      return res.status(400).json({ success: false, message: 'Your name cannot be changed for official tracking' });
    }

    await user.save();

    return res.json({
      success: true,
      message: 'Profile updated successfully!',
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role
      }
    });

  } catch (error) {
    console.error('Update Profile Error:', error.message);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
});

module.exports = router;
