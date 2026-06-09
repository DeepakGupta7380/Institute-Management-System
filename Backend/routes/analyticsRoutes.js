
import express from "express";

import {
  courseStudentCount,
  revenueAnalytics,
  topCourses
} from "../controllers/analyticsController.js";

const router = express.Router();

router.get(
  "/course-student-count",
  courseStudentCount
);

router.get(
  "/revenue",
  revenueAnalytics
);

router.get(
  "/top-courses",
  topCourses
);

export default router;