import express from "express";
import {
  createAchievement,
  getSemesterAchievements,
} from "../controllers/achievementController.js";

const router = express.Router();

router.post("/", createAchievement);

router.get("/:semester", getSemesterAchievements);

export default router;