import Enrollment from "../models/Enrollment.js";

export const createEnrollment = async (
  req,
  res
) => {
  const enrollment =
    await Enrollment.create(req.body);

  res.json(enrollment);
};

export const getEnrollments = async (
  req,
  res
) => {
  const data =
    await Enrollment.find()
      .populate("studentId")
      .populate("courseId");

  res.json(data);
};