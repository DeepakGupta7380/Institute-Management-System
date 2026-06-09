// import React from "react";

// const Courses = () => {
//   return (
//     <div>
//       <h2>Courses Page</h2>
//     </div>
//   );
// };

// export default Courses;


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
 fetchCourses,
 addCourse,
 deleteCourse,
 updateCourse
}
from "../features/courseSlice";

const Courses = () => {

 const dispatch =
 useDispatch();

 const {
  data
 } =
 useSelector(
  state =>
  state.courses
 );

 const [course,setCourse] =
 useState({

  title:"",
  category:"",
  fees:"",
  duration:""
 });

 const [editingId,
 setEditingId] =
 useState(null);

 useEffect(()=>{
  dispatch(fetchCourses());
 },[]);

 const submitHandler=(e)=>{

  e.preventDefault();

  if(editingId){

   dispatch(
    updateCourse({
      ...course,
      _id:editingId
    })
   );

   setEditingId(null);

  }else{

   dispatch(
    addCourse(course)
   );
  }

  setCourse({
   title:"",
   category:"",
   fees:"",
   duration:""
  });
 };

 const editCourse=(item)=>{
  setEditingId(item._id);

  setCourse({
   title:item.title,
   category:item.category,
   fees:item.fees,
   duration:item.duration
  });
 };

 return(
  <div>

   <h2>Courses</h2>

   <form
   onSubmit={submitHandler}
   >

    <input
    placeholder="Title"
    value={course.title}
    onChange={(e)=>
    setCourse({
      ...course,
      title:e.target.value
    })}
    />

    <input
    placeholder="Category"
    value={course.category}
    onChange={(e)=>
    setCourse({
      ...course,
      category:e.target.value
    })}
    />

    <input
    placeholder="Fees"
    value={course.fees}
    onChange={(e)=>
    setCourse({
      ...course,
      fees:e.target.value
    })}
    />

    <input
    placeholder="Duration"
    value={course.duration}
    onChange={(e)=>
    setCourse({
      ...course,
      duration:e.target.value
    })}
    />

    <button>
     {
      editingId
      ?
      "Update"
      :
      "Add Course"
     }
    </button>

   </form>

   <table>

    <thead>
     <tr>
      <th>Title</th>
      <th>Category</th>
      <th>Fees</th>
      <th>Duration</th>
      <th>Action</th>
     </tr>
    </thead>

    <tbody>

    {
     data.map(course=>(
      <tr key={course._id}>

       <td>{course.title}</td>

       <td>{course.category}</td>

       <td>{course.fees}</td>

       <td>{course.duration}</td>

       <td>

        <button
        onClick={()=>
        editCourse(course)
        }>
        Edit
        </button>

        <button
        onClick={()=>
        dispatch(
         deleteCourse(
          course._id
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

export default Courses;