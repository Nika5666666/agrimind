const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'super_secret_agrimind_key_123!@#', {
    expiresIn: '30d'
  });
};

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public (or Employee register on behalf of Farmer)
router.post('/register', async (req, res) => {
  const { name, mobile, password, role, accessCode } = req.body;

  try {
    // Basic validation
    if (!name || !mobile || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, mobile, and password' });
    }

    // Validate employee access code
    if (role === 'employee') {
      const systemAccessCode = process.env.EMPLOYEE_ACCESS_CODE || 'agrimind_staff_2026';
      if (!accessCode || accessCode !== systemAccessCode) {
        return res.status(400).json({
          success: false,
          message: 'ভুল সিক্রেট কোড! কর্মচারী একাউন্ট খোলার সিক্রেট কোডটি মেলেনি।\nInvalid Employee Access Code. Please provide the correct staff authorization code.'
        });
      }
    }


    // Check mobile validation format
    if (!/^01\d{9}$/.test(mobile)) {
      return res.status(400).json({ success: false, message: 'Mobile must be an 11-digit Bangladeshi number starting with 01' });
    }

    // Check if user already exists
    const userExists = await User.findOne({ mobile });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User with this mobile number already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      mobile,
      password,
      role: role || 'farmer' // Default to farmer if not specified
    });

    if (user) {
      return res.status(201).json({
        success: true,
        user: {
          _id: user._id,
          name: user.name,
          mobile: user.mobile,
          role: user.role
        },
        token: generateToken(user._id)
      });
    } else {
      return res.status(400).json({ success: false, message: 'Invalid user data' });
    }
  } catch (error) {
    console.error('Registration Error:', error.message);
    return res.status(500).json({ success: false, message: error.message || 'Server error' });
  }
});

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
// @access  Public
router.post('/login', async (req, res) => {
  const { mobile, password } = req.body;

  try {
    // Validation
    if (!mobile || !password) {
      return res.status(400).json({ success: false, message: 'Please provide mobile number and password' });
    }

    // Check for user
    const user = await User.findOne({ mobile });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid mobile number or password' });
    }

    // Check if password matches
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid mobile number or password' });
    }

    return res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        mobile: user.mobile,
        role: user.role
      },
      token: generateToken(user._id)
    });
  } catch (error) {
    console.error('Login Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Request forgot password OTP (SMS mock)
// @route   POST /api/auth/forgot-password
// @access  Public
router.post('/forgot-password', async (req, res) => {
  const { mobile } = req.body;

  try {
    if (!mobile) {
      return res.status(400).json({ success: false, message: 'Please provide a mobile number' });
    }

    const user = await User.findOne({ mobile });
    if (!user) {
      return res.status(404).json({ success: false, message: 'No user registered with this mobile number' });
    }

    // Generate numeric 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes from now

    user.resetOtp = otp;
    user.resetOtpExpires = otpExpires;
    await user.save();

    // MOCK SMS sending: Log clearly to console
    console.log('\n======================================================');
    console.log(`[SMS MOCK] Sent OTP: ${otp} to Mobile: ${mobile}`);
    console.log('======================================================\n');

    return res.json({
      success: true,
      message: 'A security code has been sent via SMS to your mobile number. (Mock OTP logged in backend console)'
    });
  } catch (error) {
    console.error('Forgot Password Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

// @desc    Reset password using OTP
// @route   POST /api/auth/reset-password
// @access  Public
router.post('/reset-password', async (req, res) => {
  const { mobile, otp, newPassword } = req.body;

  try {
    if (!mobile || !otp || !newPassword) {
      return res.status(400).json({ success: false, message: 'Please provide mobile, OTP, and new password' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }

    const user = await User.findOne({
      mobile,
      resetOtp: otp,
      resetOtpExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid or expired Security Code (OTP)' });
    }

    // Update password
    user.password = newPassword;
    user.resetOtp = null;
    user.resetOtpExpires = null;
    await user.save();

    return res.json({
      success: true,
      message: 'Password reset successful! You can now log in with your new password.'
    });
  } catch (error) {
    console.error('Reset Password Error:', error.message);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
