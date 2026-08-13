const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add a name'],
    trim: true
  },
  mobile: {
    type: String,
    required: [true, 'Please add a mobile number'],
    unique: true,
    trim: true,
    validate: {
      validator: function(v) {
        // Validates Bangladeshi 11-digit formats starting with 01
        return /^01\d{9}$/.test(v);
      },
      message: props => `${props.value} is not a valid 11-digit Bangladeshi mobile number starting with 01!`
    }
  },
  password: {
    type: String,
    required: [true, 'Please add a password'],
    minlength: 6
  },
  role: {
    type: String,
    enum: ['farmer', 'employee'],
    default: 'farmer'
  },
  resetOtp: {
    type: String,
    default: null
  },
  resetOtpExpires: {
    type: Date,
    default: null
  }
}, {
  timestamps: true
});

// Enforce read-only constraint on 'name' at Mongoose pre-save (for updates)
UserSchema.pre('save', async function(next) {
  // If this is an existing user and name is modified, revert it
  if (!this.isNew && this.isModified('name')) {
    const original = await this.constructor.findById(this._id);
    if (original) {
      this.name = original.name;
    }
  }

  // Hash password if modified
  if (!this.isModified('password')) {
    return next();
  }
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Match user entered password to hashed password in database
UserSchema.methods.matchPassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model('User', UserSchema);
