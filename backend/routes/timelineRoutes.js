import express from "express";
import { getTimeline } from "../controllers/timelineController.js";

const router = express.Router();

router.get("/:userId", getTimeline);

export default router;