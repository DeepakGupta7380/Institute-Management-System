// import React from "react";

// const Dashboard = () => {
//   return (
//     <div>
//       <h1>Dashboard</h1>

//       <div className="cards">

//         <div className="card">
//           Total Students
//         </div>

//         <div className="card">
//           Total Courses
//         </div>

//         <div className="card">
//           Total Enrollments
//         </div>

//         <div className="card">
//           Total Revenue
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Dashboard;


import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import { fetchStudents }
from "../features/studentSlice";

import { fetchCourses }
from "../features/courseSlice";

import { fetchEnrollments }
from "../features/enrollmentSlice";

import { fetchAnalytics }
from "../features/analyticsSlice";

const Dashboard = () => {

 const dispatch = useDispatch();

 const {
  data: students
 } = useSelector(
  state => state.students
 );

 const {
  data: courses
 } = useSelector(
  state => state.courses
 );

 const {
  data: enrollments
 } = useSelector(
  state => state.enrollments
 );

 const {
  courseCount,
  revenue,
  topCourses,
  loading
 } = useSelector(
  state => state.analytics
 );

 useEffect(() => {

  dispatch(fetchStudents());

  dispatch(fetchCourses());

  dispatch(fetchEnrollments());

  dispatch(fetchAnalytics());

 }, [dispatch]);

 const totalRevenue =
 revenue.reduce(
 (acc,item)=>
 acc + item.revenue,
 0
 );

 return (

 <div className="dashboard">

  <h1>
   Institute Dashboard
  </h1>

  {/* CARDS */}

  <div className="cards">

   <div className="card">

    <h3>
     Total Students
    </h3>

    <h2>
     {students.length}
    </h2>

   </div>

   <div className="card">

    <h3>
     Total Courses
    </h3>

    <h2>
     {courses.length}
    </h2>

   </div>

   <div className="card">

    <h3>
     Total Enrollments
    </h3>

    <h2>
     {enrollments.length}
    </h2>

   </div>

   <div className="card">

    <h3>
     Total Revenue
    </h3>

    <h2>
     ₹{totalRevenue}
    </h2>

   </div>

  </div>

  {loading &&
  <h3>
   Loading Analytics...
  </h3>}

  {/* TABLE 1 */}

  <div className="table-section">

   <h2>
    Course Wise Student Count
   </h2>

   <table>

    <thead>

     <tr>

      <th>
       Course
      </th>

      <th>
       Students
      </th>

     </tr>

    </thead>

    <tbody>

     {
      courseCount.map(
      (item,index)=>(
       <tr key={index}>

        <td>
         {item.courseName}
        </td>

        <td>
         {item.totalStudents}
        </td>

       </tr>
      ))
     }

    </tbody>

   </table>

  </div>

  {/* TABLE 2 */}

  <div className="table-section">

   <h2>
    Revenue Per Course
   </h2>

   <table>

    <thead>

     <tr>

      <th>
       Course
      </th>

      <th>
       Revenue
      </th>

     </tr>

    </thead>

    <tbody>

     {
      revenue.map(
      (item,index)=>(
       <tr key={index}>

        <td>
         {item.courseName}
        </td>

        <td>
         ₹{item.revenue}
        </td>

       </tr>
      ))
     }

    </tbody>

   </table>

  </div>

  {/* TABLE 3 */}

  <div className="table-section">

   <h2>
    Top 3 Courses
   </h2>

   <table>

    <thead>

     <tr>

      <th>
       Course
      </th>

      <th>
       Enrollments
      </th>

     </tr>

    </thead>

    <tbody>

     {
      topCourses.map(
      (item,index)=>(
       <tr key={index}>

        <td>
         {item._id}
        </td>

        <td>
         {item.totalStudents}
        </td>

       </tr>
      ))
     }

    </tbody>

   </table>

  </div>

 </div>

 );
};

export default Dashboard;