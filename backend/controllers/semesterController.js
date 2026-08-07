import Semester from "../models/Semester.js";

// Create Semester
export const createSemester = async (req, res) => {
  try {
    const { user, semesterNumber, academicYear, description } = req.body;

    if (!user || !semesterNumber || !academicYear) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    // Check if semester already exists for this user
    const existingSemester = await Semester.findOne({
      user,
      semesterNumber,
    });

    if (existingSemester) {
      return res.status(400).json({
        message: "Semester already exists",
      });
    }

    const semester = await Semester.create({
      user,
      semesterNumber,
      academicYear,
      description,
    });

    res.status(201).json({
      message: "Semester created successfully",
      semester,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get all semesters of a user
export const getSemesters = async (req, res) => {
  try {
    const { user } = req.params;

    const semesters = await Semester.find({ user }).sort({
      semesterNumber: 1,
    });

    res.status(200).json(semesters);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};