import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import connectDB from './config/db.js';
import authRoutes from "./routes/authRoutes.js";
import semesterRoutes from "./routes/semesterRoutes.js";
import memoryRoutes from "./routes/memoryRoutes.js";
import achievementRoutes from "./routes/achievementRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import timelineRoutes from "./routes/timelineRoutes.js";
import timeCapsuleRoutes from "./routes/timeCapsuleRoutes.js";
import storyRoutes from "./routes/storyRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";
import scrapbookRoutes from "./routes/scrapbookRoutes.js";
import path from "path";

console.log("🚀 SERVER UPDATED");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5175",
      "https://chapter-memory-museum.onrender.com",
    ],
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRoutes);
app.use("/api/semesters", semesterRoutes);
app.use("/api/memories", memoryRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/search", searchRoutes);
app.use("/api/timeline", timelineRoutes);
app.use("/api/capsules", timeCapsuleRoutes);
app.use("/api/story", storyRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/scrapbook", scrapbookRoutes);
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();