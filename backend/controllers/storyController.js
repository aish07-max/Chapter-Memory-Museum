import User from "../models/User.js";
import Semester from "../models/Semester.js";
import Memory from "../models/Memory.js";
import Achievement from "../models/Achievement.js";
import Project from "../models/Project.js";

export const generateStory = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);

    const semesters = await Semester.find({ user: userId }).sort({
      semesterNumber: 1,
    });

    let story = `📖 ${user.name}'s Chapter\n\n`;

    for (const semester of semesters) {

        story += `🌟 Semester ${semester.semesterNumber} (${semester.academicYear})\n`;
        story += `${semester.description}\n\n`;

        const memories = await Memory.find({ semester: semester._id });

        memories.forEach(memory => {
            story += `📸 ${memory.title} - ${memory.description}\n`;
        });

        const achievements = await Achievement.find({ semester: semester._id });

        achievements.forEach(achievement => {
            story += `🏆 ${achievement.title}\n`;
        });

        const projects = await Project.find({ semester: semester._id });

        projects.forEach(project => {
            story += `💻 Built "${project.title}" using ${project.techStack.join(", ")}\n`;
        });

        story += "\n";
    }

    res.json({
      story,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};