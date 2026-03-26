const express = require("express");
const router = express.Router();
const Note = require("../models/note");

// GET all notes
router.get("/", async (req, res) => {
  const notes = await Note.find();
  res.json(notes);
});

// ADD note
router.post("/", async (req, res) => {
  const newNote = new Note({
    text: req.body.text
  });

  const savedNote = await newNote.save();
  res.json(savedNote);
});

// DELETE note
router.delete("/:id", async (req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// UPDATE note (important for MERN)
router.put("/:id", async (req, res) => {
  const updated = await Note.findByIdAndUpdate(
    req.params.id,
    { text: req.body.text },
    { new: true }
  );

  res.json(updated);
});

module.exports = router;