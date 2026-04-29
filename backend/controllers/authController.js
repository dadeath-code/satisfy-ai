const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { ApiError } = require('../middleware/errorMiddleware');

const emailRegex = /\S+@\S+\.\S+/;

const signToken = (userId) => {
  if (!process.env.JWT_SECRET) {
    throw new ApiError('JWT_SECRET is required', 500);
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  businessName: user.businessName,
  businessType: user.businessType,
  phone: user.phone,
  createdAt: user.createdAt,
});

const signup = async (req, res, next) => {
  try {
    const { name, email, password, role, businessName, businessType, phone } = req.body;

    if (!name || !email || !password || !role) {
      throw new ApiError('Name, email, password, and role are required', 400);
    }

    if (!['individual', 'business'].includes(role)) {
      throw new ApiError('Role must be individual or business', 400);
    }

    if (!emailRegex.test(email)) {
      throw new ApiError('Invalid email format', 400);
    }

    if (password.length < 6) {
      throw new ApiError('Password must be at least 6 characters', 400);
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new ApiError('Email is already registered', 409);
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
      businessName,
      businessType,
      phone,
    });

    res.status(201).json({
      success: true,
      token: signToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new ApiError('Email and password are required', 400);
    }

    if (!emailRegex.test(email)) {
      throw new ApiError('Invalid email format', 400);
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new ApiError('Invalid email or password', 401);
    }

    const passwordsMatch = await bcrypt.compare(password, user.password);
    if (!passwordsMatch) {
      throw new ApiError('Invalid email or password', 401);
    }

    res.json({
      success: true,
      token: signToken(user._id),
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  signup,
  login,
};
