import mongoose from "mongoose";

const enrollmentSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Student"
  },

  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Course"
  },

  enrollmentDate: {
    type: Date,
    default: Date.now
  },

  status: {
    type: String,
    enum: ["Active", "Completed"],
    default: "Active"
  }
});

export default mongoose.model("Enrollment", enrollmentSchema);