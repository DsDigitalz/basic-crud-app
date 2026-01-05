const jwt = require("jsonwebtoken");
const User = require("../models/user.models");

// Function to generate a JWT token
const generateToken = (id) => {
  // Sign the token with the user ID, using the JWT secret from environment variables
  // Token expires in 30 days
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: "30d",
  });
};

// Middleware to protect routes by verifying JWT token
const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with 'Bearer'
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extract the token from the header
      token = req.headers.authorization.split(" ")[1];

      // Verify the token using the JWT secret
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Fetch the user from database and attach to request (excluding password)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // Proceed to the next middleware or route handler
    } catch (error) {
      // If token verification fails, return 401 Unauthorized
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  } else {
    // If no token is provided, return 401 Unauthorized
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

// Middleware for role-based access control (admin only)
const admin = (req, res, next) => {
  // Check if the user exists and has admin role
  if (req.user && req.user.role === "admin") {
    next(); // Allow access for admin
  } else {
    res.status(401).json({ message: "Not authorized as an admin" });
  }
};

module.exports = {
  generateToken,
  protect,
  admin,
};
