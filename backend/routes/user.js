const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect, employeeOnly } = require('../middleware/auth');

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

// @desc    Get farmer by mobile number (Employee only)
// @route   GET /api/user/farmer/:mobile
// @access  Private/Employee
router.get('/farmer/:mobile', protect, employeeOnly, async (req, res) => {
  try {
    const farmer = await User.findOne({ mobile: req.params.mobile, role: 'farmer' }).select('-password');
    if (!farmer) {
      return res.status(404).json({ success: false, message: 'Farmer not found with this mobile number' });
    }
    return res.json({ success: true, farmer });
  } catch (error) {
    console.error('Search Farmer Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Fix/Update farmer account (Employee only)
// @route   PUT /api/user/farmer/:id/fix
// @access  Private/Employee
router.put('/farmer/:id/fix', protect, employeeOnly, async (req, res) => {
  const { mobile, newPassword } = req.body;
  
  try {
    const farmer = await User.findOne({ _id: req.params.id, role: 'farmer' });
    if (!farmer) {
      return res.status(404).json({ success: false, message: 'Farmer not found' });
    }

    let updated = false;

    // Update Mobile
    if (mobile && mobile !== farmer.mobile) {
      if (!/^01\d{9}$/.test(mobile)) {
        return res.status(400).json({ success: false, message: 'Mobile must be an 11-digit Bangladeshi number starting with 01' });
      }
      const mobileExists = await User.findOne({ mobile });
      if (mobileExists) {
        return res.status(400).json({ success: false, message: 'Mobile number is already registered' });
      }
      farmer.mobile = mobile;
      updated = true;
    }

    // Update Password (bypass current password check)
    if (newPassword) {
      if (newPassword.length < 6) {
        return res.status(400).json({ success: false, message: 'New password must be at least 6 characters' });
      }
      farmer.password = newPassword;
      updated = true;
    }

    if (!updated) {
      return res.status(400).json({ success: false, message: 'No changes provided' });
    }

    await farmer.save();
    return res.json({ success: true, message: 'Farmer account updated successfully!' });

  } catch (error) {
    console.error('Fix Farmer Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
