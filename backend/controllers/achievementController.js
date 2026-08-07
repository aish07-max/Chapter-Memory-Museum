import Achievement from "../models/Achievement.js";

// Create Achievement
export const createAchievement = async (req, res) => {
  try {
    const {
      user,
      semester,
      title,
      description,
      issuer,
      certificateUrl,
      achievementDate,
      tags,
    } = req.body;

    if (!user || !semester || !title || !achievementDate) {
      return res.status(400).json({
        message: "Please fill all required fields",
      });
    }

    const achievement = await Achievement.create({
      user,
      semester,
      title,
      description,
      issuer,
      certificateUrl,
      achievementDate,
      tags,
    });

    res.status(201).json({
      message: "Achievement created successfully",
      achievement,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get achievements of a semester
export const getSemesterAchievements = async (req, res) => {
  try {
    const { semester } = req.params;

    const achievements = await Achievement.find({ semester }).sort({
      achievementDate: -1,
    });

    res.status(200).json(achievements);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};