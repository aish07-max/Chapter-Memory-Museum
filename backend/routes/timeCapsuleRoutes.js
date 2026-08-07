import express from "express";

import {
  createCapsule,
  getCapsules,
  deleteTimeCapsule,
} from "../controllers/timeCapsuleController.js";

const router = express.Router();

router.post("/", createCapsule);

router.get("/:userId", getCapsules);

router.delete("/:id", deleteTimeCapsule);

export default router;