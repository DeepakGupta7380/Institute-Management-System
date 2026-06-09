// import React from "react";

// const Students = () => {
//   return (
//     <div>
//       <h2>Students Page</h2>
//     </div>
//   );
// };

// export default Students;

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
 fetchStudents,
 addStudent,
 deleteStudent
}
from "../features/studentSlice";

const Students = () => {

 const dispatch =
 useDispatch();

 const {
  data,
  loading
 } =
 useSelector(
  state =>
  state.students
 );

 const [student,setStudent] =
 useState({

  name:"",
  email:"",
  mobile:""
 });

 useEffect(()=>{
  dispatch(fetchStudents());
 },[]);

 const submitHandler=(e)=>{
  e.preventDefault();

  dispatch(
   addStudent(student)
  );

  setStudent({
   name:"",
   email:"",
   mobile:""
  });
 };

 return(
  <div>

   <h2>
    Students
   </h2>

   <form
   onSubmit={submitHandler}
   >

    <input
    placeholder="Name"
    value={student.name}
    onChange={(e)=>
    setStudent({
      ...student,
      name:e.target.value
    })}
    />

    <input
    placeholder="Email"
    value={student.email}
    onChange={(e)=>
    setStudent({
      ...student,
      email:e.target.value
    })}
    />

    <input
    placeholder="Mobile"
    value={student.mobile}
    onChange={(e)=>
    setStudent({
      ...student,
      mobile:e.target.value
    })}
    />

    <button>
      Add Student
    </button>

   </form>

   {loading &&
   <h3>Loading...</h3>}

   <table>

    <thead>
      <tr>
       <th>Name</th>
       <th>Email</th>
       <th>Mobile</th>
       <th>Action</th>
      </tr>
    </thead>

    <tbody>

    {
     data.map(student=>(
      <tr key={student._id}>

       <td>
        {student.name}
       </td>

       <td>
        {student.email}
       </td>

       <td>
        {student.mobile}
       </td>

       <td>
        <button
        onClick={()=>
        dispatch(
         deleteStudent(
          student._id
         )
        )}
        >
        Delete
        </button>
       </td>

      </tr>
     ))
    }

    </tbody>

   </table>

  </div>
 )
}

export default Students;