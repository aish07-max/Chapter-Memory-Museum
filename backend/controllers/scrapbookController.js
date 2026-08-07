import Semester from "../models/Semester.js";
import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const getScrapbook = async (req, res) => {
  try {
    const semesterId = req.params.semesterId;

    const semester = await Semester.findById(semesterId);

    if (!semester) {
      return res.status(404).json({
        message: "Semester not found",
      });
    }

    const memories = await Memory.find({ semester: semesterId });
    const achievements = await Achievement.find({ semester: semesterId });
    const projects = await Project.find({ semester: semesterId });

    res.status(200).json({
      semester,
      memories,
      achievements,
      projects,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};