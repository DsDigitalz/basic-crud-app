const Note = require("../models/note.models");

// @desc    Get all notes
// @route   GET /api/notes
// @access  Public (or protected if needed)
const getNotes = async (req, res) => {
  try {
    // Fetch all notes and populate user details
    const notes = await Note.find({}).populate("user", "name email");
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single note by ID
// @route   GET /api/notes/:id
// @access  Public
const getNoteById = async (req, res) => {
  try {
    // Find note by ID and populate user details
    const note = await Note.findById(req.params.id).populate(
      "user",
      "name email"
    );

    if (note) {
      res.json(note);
    } else {
      res.status(404).json({ message: "Note not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new note
// @route   POST /api/notes
// @access  Private (authenticated users only)
const createNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Create new note with the authenticated user's ID
    const note = await Note.create({
      title,
      content,
      user: req.user, // req.user is set by the protect middleware
    });

    // Fetch the created note with populated user details
    const createdNote = await Note.findById(note._id).populate(
      "user",
      "name email"
    );

    res.status(201).json(createdNote);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a note
// @route   PUT /api/notes/:id
// @access  Private (owner or admin)
const updateNote = async (req, res) => {
  try {
    const { title, content } = req.body;

    // Find the note by ID
    const note = await Note.findById(req.params.id);

    if (note) {
      // Check if the user is the owner or an admin
      if (
        note.user.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res
          .status(401)
          .json({ message: "Not authorized to update this note" });
      }

      // Update the note fields
      note.title = title || note.title;
      note.content = content || note.content;

      // Save the updated note
      const updatedNote = await note.save();

      // Populate user details
      await updatedNote.populate("user", "name email");

      res.json(updatedNote);
    } else {
      res.status(404).json({ message: "Note not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a note
// @route   DELETE /api/notes/:id
// @access  Private (owner or admin)
const deleteNote = async (req, res) => {
  try {
    // Find the note by ID
    const note = await Note.findById(req.params.id);

    if (note) {
      // Check if the user is the owner or an admin
      if (
        note.user.toString() !== req.user._id.toString() &&
        req.user.role !== "admin"
      ) {
        return res
          .status(401)
          .json({ message: "Not authorized to delete this note" });
      }

      // Delete the note
      await Note.deleteOne({ _id: req.params.id });

      res.json({ message: "Note removed" });
    } else {
      res.status(404).json({ message: "Note not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};
