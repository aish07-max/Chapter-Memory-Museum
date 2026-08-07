import TimeCapsule from "../models/TimeCapsule.js";

// Create Capsule
export const createCapsule = async (req, res) => {
  try {
    const capsule = await TimeCapsule.create(req.body);

    res.status(201).json({
      message: "Time Capsule Created",
      capsule,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Get Capsules
export const getCapsules = async (req, res) => {
  try {
    const capsules = await TimeCapsule.find({
      user: req.params.userId,
    });

    const result = capsules.map((capsule) => {

      const unlocked = new Date() >= capsule.unlockDate;

      return {
        id: capsule._id,
        title: capsule.title,
        unlockDate: capsule.unlockDate,
        unlocked,
        message: unlocked ? capsule.message : "🔒 Locked until unlock date",
      };

    });

    res.json(result);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// Delete Time Capsule
export const deleteTimeCapsule = async (req, res) => {
  try {
    const { id } = req.params;

    const capsule = await TimeCapsule.findById(id);

    if (!capsule) {
      return res.status(404).json({
        message: "Time Capsule not found",
      });
    }

    await TimeCapsule.findByIdAndDelete(id);

    res.status(200).json({
      message: "Time Capsule deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};