import Course from "../models/Course.js";

export const addCourse = async (req, res) => {
  const course = await Course.create(req.body);

  res.json(course);
};

export const getCourses = async (req, res) => {
  const courses = await Course.find();

  res.json(courses);
};

export const deleteCourse = async (req, res) => {
  await Course.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Course Deleted"
  });
};

export const updateCourse = async (
  req,
  res
) => {
  const course =
    await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

  res.json(course);
};