import express from "express";

import {
  addCourse,
  getCourses,
  deleteCourse,
  updateCourse
} from "../controllers/courseController.js";

const router = express.Router();

router.post("/", addCourse);

router.get("/", getCourses);

router.put("/:id", updateCourse);

router.delete("/:id", deleteCourse);

export default router;