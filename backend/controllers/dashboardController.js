import Semester from "../models/Semester.js";
import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const getDashboard = async (req, res) => {
  try {
    const { userId } = req.params;

    const totalSemesters = await Semester.countDocuments({ user: userId });
    const totalMemories = await Memory.countDocuments({ user: userId });
    const totalAchievements = await Achievement.countDocuments({ user: userId });
    const totalProjects = await Project.countDocuments({ user: userId });

    const projects = await Project.find({ user: userId });

    let skills = [];

    projects.forEach((project) => {
      skills.push(...project.skillsLearned);
    });

    skills = [...new Set(skills)];

    res.status(200).json({
      totalSemesters,
      totalMemories,
      totalAchievements,
      totalProjects,
      skills,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};