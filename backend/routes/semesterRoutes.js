import express from "express";
import {
  createSemester,
  getSemesters,
} from "../controllers/semesterController.js";

const router = express.Router();

// Create a semester
router.post("/", createSemester);

// Get all semesters of a user
router.get("/:user", getSemesters);

export default router;