import Project from "../models/Project.js";

// Create Project
export const createProject = async (req, res) => {
  try {
    const {
      user,
      semester,
      title,
      description,
      techStack,
      skillsLearned,
      githubLink,
      screenshots,
      teammates,
      reflection,
      startDate,
      endDate,
      projectType,
      status,
      tags,
    } = req.body;

    if (!user || !semester || !title) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const project = await Project.create({
      user,
      semester,
      title,
      description,
      techStack,
      skillsLearned,
      githubLink,
      screenshots,
      teammates,
      reflection,
      startDate,
      endDate,
      projectType,
      status,
      tags,
    });

    res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Projects by Semester
export const getSemesterProjects = async (req, res) => {
  try {
    const { semester } = req.params;

    const projects = await Project.find({ semester }).sort({
      createdAt: -1,
    });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};