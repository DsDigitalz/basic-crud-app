const mongoose = require("mongoose");

// Define the Note schema
const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"], // Title field is mandatory
      trim: true, // Remove whitespace from both ends
    },
    content: {
      type: String,
      required: [true, "Content is required"], // Content field is mandatory
      trim: true, // Remove whitespace
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // Reference to the User model
      required: [true, "User is required"], // User field is mandatory
    },
  },
  {
    timestamps: true, // Automatically add createdAt and updatedAt fields
  }
);

// Create the Note model from the schema
const Note = mongoose.model("Note", noteSchema);

module.exports = Note;
