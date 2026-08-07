import express from "express";
import { generateStory } from "../controllers/storyController.js";

const router = express.Router();

router.get("/:userId", generateStory);

export default router;