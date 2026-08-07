import Memory from "../models/Memory.js";

// ========================
// Create Memory
// ========================
export const createMemory = async (req, res) => {
  try {

    const {
      user,
      semester,
      title,
      description,
      eventDate,
      location,
    } = req.body;

    // Convert tags from JSON string to array
    const tags = req.body.tags
      ? JSON.parse(req.body.tags)
      : [];

    // Uploaded image URL
    const photo = req.file
      ? `http://localhost:5000/uploads/${req.file.filename}`
      : "";

    const photos = photo ? [photo] : [];

    if (!user || !semester || !title || !eventDate) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const memory = await Memory.create({
      user,
      semester,
      title,
      description,
      photos,
      tags,
      eventDate,
      location,
    });

    res.status(201).json({
      message: "Memory created successfully",
      memory,
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};

// ========================
// Get Semester Memories
// ========================
export const getSemesterMemories = async (req, res) => {
  try {

    const { semester } = req.params;

    const memories = await Memory.find({ semester }).sort({
      eventDate: -1,
    });

    res.status(200).json(memories);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ========================
// Get User Memories
// ========================
export const getUserMemories = async (req, res) => {
  try {

    const memories = await Memory.find({
      user: req.params.userId,
    }).sort({
      eventDate: -1,
    });

    res.status(200).json(memories);

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};

// ========================
// Delete Memory
// ========================
export const deleteMemory = async (req, res) => {
  try {

    const { id } = req.params;

    const memory = await Memory.findById(id);

    if (!memory) {
      return res.status(404).json({
        message: "Memory not found",
      });
    }

    await Memory.findByIdAndDelete(id);

    res.status(200).json({
      message: "Memory deleted successfully",
    });

  } catch (error) {

    console.log(error);

    res.status(500).json({
      message: error.message,
    });

  }
};