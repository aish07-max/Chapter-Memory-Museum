import express from "express";
import upload from "../middleware/upload.js";

console.log("✅ memoryRoutes loaded");

import {
  createMemory,
  getSemesterMemories,
  getUserMemories,
  deleteMemory,
} from "../controllers/memoryController.js";

const router = express.Router();

// Create Memory
router.post(
  "/",
  upload.single("photo"),
  createMemory
);

router.get("/user/:userId", getUserMemories);

// Get all memories of a semester
router.get("/:semester", getSemesterMemories);

router.delete("/:id", deleteMemory);

export default router;