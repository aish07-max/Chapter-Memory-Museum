import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const globalSearch = async (req, res) => {
  try {
    const { q, user } = req.query;

    if (!q || !user) {
      return res.status(400).json({
        message: "Search query and user are required",
      });
    }

    const memories = await Memory.find({
      user,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
        { location: { $regex: q, $options: "i" } },
      ],
    });

    const achievements = await Achievement.find({
      user,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { category: { $regex: q, $options: "i" } },
      ],
    });

    const projects = await Project.find({
      user,
      $or: [
        { title: { $regex: q, $options: "i" } },
        { description: { $regex: q, $options: "i" } },
        { techStack: { $regex: q, $options: "i" } },
        { skillsLearned: { $regex: q, $options: "i" } },
        { tags: { $regex: q, $options: "i" } },
      ],
    });

    res.status(200).json({
      totalResults:
        memories.length +
        achievements.length +
        projects.length,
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