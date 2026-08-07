import Semester from "../models/Semester.js";
import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const getAnalytics = async (req, res) => {
  try {
    const userId = req.params.userId;

    const semesters = await Semester.countDocuments({ user: userId });
    const memories = await Memory.countDocuments({ user: userId });
    const achievements = await Achievement.countDocuments({ user: userId });
    const projects = await Project.countDocuments({ user: userId });

    const allProjects = await Project.find({ user: userId });

    let tech = {};

    allProjects.forEach(project => {
      project.techStack.forEach(stack => {
        tech[stack] = (tech[stack] || 0) + 1;
      });
    });

    let favoriteTech = "None";

    if (Object.keys(tech).length > 0) {
      favoriteTech = Object.keys(tech).reduce((a, b) =>
        tech[a] > tech[b] ? a : b
      );
    }

    res.json({
      totalSemesters: semesters,
      totalMemories: memories,
      totalAchievements: achievements,
      totalProjects: projects,
      favoriteTech
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};