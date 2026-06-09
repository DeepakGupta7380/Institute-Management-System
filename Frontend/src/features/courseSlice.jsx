import {
 createSlice,
 createAsyncThunk
}
from "@reduxjs/toolkit";

import API from "../services/api";

export const fetchCourses =
createAsyncThunk(
 "courses/fetchCourses",
 async()=>{

  const response =
  await API.get("/courses");

  return response.data;
 }
);

export const addCourse =
createAsyncThunk(
 "courses/addCourse",
 async(data)=>{

  const response =
  await API.post(
   "/courses",
   data
  );

  return response.data;
 }
);

export const deleteCourse =
createAsyncThunk(
 "courses/deleteCourse",
 async(id)=>{

  await API.delete(
   `/courses/${id}`
  );

  return id;
 }
);

export const updateCourse =
createAsyncThunk(
 "courses/updateCourse",
 async(course)=>{

  const response =
  await API.put(
   `/courses/${course._id}`,
   course
  );

  return response.data;
 }
);

const courseSlice =
createSlice({

 name:"courses",

 initialState:{
  data:[],
  loading:false,
  error:null
 },

 reducers:{},

 extraReducers:(builder)=>{

  builder

  .addCase(
   fetchCourses.pending,
   (state)=>{
    state.loading=true;
   }
  )

  .addCase(
   fetchCourses.fulfilled,
   (state,action)=>{
    state.loading=false;
    state.data=action.payload;
   }
  )

  .addCase(
   fetchCourses.rejected,
   (state,action)=>{
    state.loading=false;
    state.error=action.error.message;
   }
  )

  .addCase(
   addCourse.fulfilled,
   (state,action)=>{
    state.data.push(
     action.payload
    );
   }
  )

  .addCase(
   deleteCourse.fulfilled,
   (state,action)=>{
    state.data =
    state.data.filter(
     item =>
     item._id !==
     action.payload
    );
   }
  )

  .addCase(
   updateCourse.fulfilled,
   (state,action)=>{

    const index =
    state.data.findIndex(
     item =>
     item._id ===
     action.payload._id
    );

    state.data[index] =
    action.payload;
   }
  );
 }
});

export default
courseSlice.reducer;