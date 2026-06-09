import Enrollment from "../models/Enrollment.js";

export const courseStudentCount =
  async (req, res) => {
    const result =
      await Enrollment.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course"
          }
        },
        {
          $unwind: "$course"
        },
        {
          $group: {
            _id: "$course.title",
            totalStudents: {
              $sum: 1
            }
          }
        },
        {
          $project: {
            _id: 0,
            courseName: "$_id",
            totalStudents: 1
          }
        }
      ]);

    res.json(result);
  };

  export const revenueAnalytics =
  async (req, res) => {
    const result =
      await Enrollment.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course"
          }
        },
        {
          $unwind: "$course"
        },
        {
          $group: {
            _id: "$course.title",
            revenue: {
              $sum: "$course.fees"
            }
          }
        },
        {
          $project: {
            _id: 0,
            courseName: "$_id",
            revenue: 1
          }
        }
      ]);

    res.json(result);
  };

  export const topCourses =
  async (req, res) => {
    const result =
      await Enrollment.aggregate([
        {
          $lookup: {
            from: "courses",
            localField: "courseId",
            foreignField: "_id",
            as: "course"
          }
        },
        {
          $unwind: "$course"
        },
        {
          $group: {
            _id: "$course.title",
            totalStudents: {
              $sum: 1
            }
          }
        },
        {
          $sort: {
            totalStudents: -1
          }
        },
        {
          $limit: 3
        }
      ]);

    res.json(result);
  };