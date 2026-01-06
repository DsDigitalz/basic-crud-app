const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Define the User schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"], // Name field is mandatory
      trim: true, // Remove whitespace from both ends
    },
    email: {
      type: String,
      required: [true, "Email is required"], // Email field is mandatory
      unique: true, // Email must be unique
      lowercase: true, // Convert email to lowercase
      trim: true, // Remove whitespace
      match: [
        /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
        "Please enter a valid email",
      ], // Email validation regex
    },
    password: {
      type: String,
      required: [true, "Password is required"], // Password field is mandatory
      minlength: [6, "Password must be at least 6 characters long"], // Minimum length validation
    },
    role: {
      type: String,
      enum: ["user", "admin"], // Role can be either 'user' or 'admin'
      default: "user", // Default role is 'user'
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Pre-save middleware to hash the password before saving
userSchema.pre("save", async function (next) {
  // Only hash the password if it has been modified (or is new)
  if (!this.isModified("password")) return next();

  try {
    // Hash the password with a salt round of 12
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    // No need to call next() in async pre-save hooks
  } catch (error) {
    next(error);
  }
});

// Instance method to compare entered password with hashed password
userSchema.methods.comparePassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Create the User model from the schema
const User = mongoose.model("User", userSchema);

module.exports = User;
