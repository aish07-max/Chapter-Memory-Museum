import express from "express";
import {
  createProject,
  getSemesterProjects,
} from "../controllers/projectController.js";

const router = express.Router();

router.post("/", createProject);

router.get("/:semester", getSemesterProjects);

export default router;