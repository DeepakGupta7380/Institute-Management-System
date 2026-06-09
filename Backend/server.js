import express from "express";
import dotenv from "dotenv";
import cors from "cors";

import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import studentRoutes from "./routes/studentRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import enrollmentRoutes from "./routes/enrollmentRoutes.js";
import analyticsRoutes from "./routes/analyticsRoutes.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

connectDB();

app.use("/api/auth", authRoutes);

app.use("/api/students", studentRoutes);

app.use("/api/courses", courseRoutes);

app.use(
  "/api/enrollments",
  enrollmentRoutes
);

app.use(
  "/api/analytics",
  analyticsRoutes
);

app.get("/api", (req, res) => {
  res.send("API Running");
});

app.listen(
  process.env.PORT,
  () => {
    console.log(
      `Server Running On Port ${process.env.PORT}`
    );
  }
);