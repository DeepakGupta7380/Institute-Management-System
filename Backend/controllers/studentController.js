import Student from "../models/Student.js";

export const addStudent = async (req, res) => {
  const student = await Student.create(req.body);

  res.json(student);
};

export const getStudents = async (req, res) => {
  const students = await Student.find();

  res.json(students);
};

export const deleteStudent = async (req, res) => {
  await Student.findByIdAndDelete(
    req.params.id
  );

  res.json({
    message: "Student Deleted"
  });
};