import Semester from "../models/Semester.js";
import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const getTimeline = async (req, res) => {
  try {
    const { userId } = req.params;

    const semesters = await Semester.find({ user: userId }).sort({
      semesterNumber: 1,
    });

    let timeline = [];

    for (const semester of semesters) {
      timeline.push({
        type: "Semester",
        semesterNumber: semester.semesterNumber,
        academicYear: semester.academicYear,
        title: semester.title,
        description: semester.description,
        createdAt: semester.createdAt,
      });

      const memories = await Memory.find({
        semester: semester._id,
      });

      memories.forEach((memory) => {
        timeline.push({
          type: "Memory",
          ...memory.toObject(),
        });
      });

      const achievements = await Achievement.find({
        semester: semester._id,
      });

      achievements.forEach((achievement) => {
        timeline.push({
          type: "Achievement",
          ...achievement.toObject(),
        });
      });

      const projects = await Project.find({
        semester: semester._id,
      });

      projects.forEach((project) => {
        timeline.push({
          type: "Project",
          ...project.toObject(),
        });
      });
    }

    timeline.sort(
      (a, b) => new Date(a.createdAt) - new Date(b.createdAt)
    );

    res.status(200).json(timeline);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};