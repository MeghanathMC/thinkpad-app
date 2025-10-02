import express from "express";
import { createNote, deleteNote, getNote, getNoteById, updateNote } from "../controllers/noteController.js";
const router = express.Router();

// to get the note
router.get("/",getNote);

// to get the individual note
router.get("/:id",getNoteById);

// to create a note
router.post("/",createNote);


// to update the note
router.put("/:id",updateNote);


// to delete the note
router.delete("/:id",deleteNote);

export default router;