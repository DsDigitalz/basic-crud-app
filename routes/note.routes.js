const express = require("express");
const router = express.Router();
const {
  getNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
} = require("../controllers/note.controller");
const { protect } = require("../config/auth");

// Route to get all notes
// GET /api/notes
router.get("/", getNotes);

// Route to get a single note by ID
// GET /api/notes/:id
router.get("/:id", getNoteById);

// Route to create a new note (protected)
// POST /api/notes
router.post("/", protect, createNote);

// Route to update a note (protected)
// PUT /api/notes/:id
router.put("/:id", protect, updateNote);

// Route to delete a note (protected)
// DELETE /api/notes/:id
router.delete("/:id", protect, deleteNote);

module.exports = router;
