import Note from "../model/noteModel.js";

// get all notes controller
export const getNote = async (req, res) => {
  try {
    const allNotes = await Note.find().sort({createdAt: -1});
    res.status(200).json(allNotes);
  } catch (error) {
    console.error("Error in getting the notes", error);
    res.status(500).json({
      message: "Interal server error",
    });
  }
};

// create a note controller
export const createNote = async (req, res) => {
  const { title, content } = req.body;
  console.log(req.body);

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }
  try {
    const createdNote = await Note.create({
      title,
      content,
    });

    res.status(201).json({
      message: "Note created successfully",
      note: createdNote,
    });
  } catch (error) {
    console.error("Error in creating the note", error.message);
    res.status(500).json({
      message: "Internal server error",
    });
  }
};

// get the individual note by id

export const getNoteById = async (req, res) => {
  try {
    const getNoteId = await Note.findById(req.params.id);

    if (!getNoteId) {
      return res.status(404).json({
        message: "Note Id not found",
      });
    }

    res.status(200).json({
      note: getNoteId,
    });
  } catch (error) {
    console.error("Error in getting the note by ID", error.message);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
// to update the note
export const updateNote = async (req, res) => {
  const { title, content } = req.body;
  try {
    const updateNoteId = await Note.findByIdAndUpdate(
      req.params.id,
      {
        title,
        content,
      },
      {
        new: true,
      }
    );
    if (!updateNoteId) {
      return res.status(404).json({
        message: "Note Not found",
      });
    }

    res.status(200).json({
      message: "Note updated successfully",
      updateNote: updateNoteId,
    });
  } catch (error) {
    console.error("Error in updating the note", error.message);
    res.status(500).json({
      message: "Internal Server Error",
    });
  }
};

// to delelte the note
export const deleteNote = async (req, res) => {
  try {
    const deleteNoteId = await Note.findByIdAndDelete(req.params.id);

    if (!deleteNoteId) {
      return res.status(404).json({
        message: "Note not found",
      });
    }

    res.status(200).json({
      message: "post deleted successfully",
    });
  } catch (error) {
    console.error("Error in deleting the note", error.message);
    return res.status(500).json({
      message: "Internal Server Error",
    });
  }
};
