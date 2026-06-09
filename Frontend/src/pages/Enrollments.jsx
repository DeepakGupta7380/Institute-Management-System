// import React from "react";

// const Enrollments = () => {
//   return (
//     <div>
//       <h2>Enrollments Page</h2>
//     </div>
//   );
// };

// export default Enrollments;


import React,
{
 useEffect,
 useState
}
from "react";

import {
 useDispatch,
 useSelector
}
from "react-redux";

import {
 fetchStudents
}
from "../features/studentSlice";

import {
 fetchCourses
}
from "../features/courseSlice";

import {
 createEnrollment,
 fetchEnrollments
}
from "../features/enrollmentSlice";

const Enrollments = () => {

 const dispatch =
 useDispatch();

 const {
  data:students
 } =
 useSelector(
  state =>
  state.students
 );

 const {
  data:courses
 } =
 useSelector(
  state =>
  state.courses
 );

 const {
  data:enrollments
 } =
 useSelector(
  state =>
  state.enrollments
 );

 const [formData,
 setFormData] =
 useState({

  studentId:"",
  courseId:"",
  status:"Active"
 });

 useEffect(()=>{

  dispatch(
   fetchStudents()
  );

  dispatch(
   fetchCourses()
  );

  dispatch(
   fetchEnrollments()
  );

 },[]);

 const submitHandler=(e)=>{

  e.preventDefault();

  dispatch(
   createEnrollment(
    formData
   )
  );
 };

 return(
  <div>

   <h2>
    Enrollments
   </h2>

   <form
   onSubmit={submitHandler}
   >

    <select
    onChange={(e)=>
    setFormData({
      ...formData,
      studentId:
      e.target.value
    })}
    >

     <option>
      Select Student
     </option>

     {
      students.map(item=>(
       <option
       key={item._id}
       value={item._id}
       >
       {item.name}
       </option>
      ))
     }

    </select>

    <select
    onChange={(e)=>
    setFormData({
      ...formData,
      courseId:
      e.target.value
    })}
    >

     <option>
      Select Course
     </option>

     {
      courses.map(item=>(
       <option
       key={item._id}
       value={item._id}
       >
       {item.title}
       </option>
      ))
     }

    </select>

    <button>
      Enroll
    </button>

   </form>

   <table>

    <thead>
      <tr>
       <th>Student</th>
       <th>Course</th>
       <th>Status</th>
      </tr>
    </thead>

    <tbody>

    {
     enrollments.map(item=>(
      <tr key={item._id}>

       <td>
        {item.studentId?.name}
       </td>

       <td>
        {item.courseId?.title}
       </td>

       <td>
        {item.status}
       </td>

      </tr>
     ))
    }

    </tbody>

   </table>

  </div>
 )
}

export default Enrollments;