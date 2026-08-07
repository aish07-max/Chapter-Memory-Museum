import express from "express";
import { getScrapbook } from "../controllers/scrapbookController.js";

const router = express.Router();

router.get("/:semesterId", getScrapbook);

export default router;