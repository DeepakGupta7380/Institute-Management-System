import {
 createSlice,
 createAsyncThunk
}
from "@reduxjs/toolkit";

import API from "../services/api";

export const fetchStudents =
createAsyncThunk(
 "students/fetchStudents",
 async () => {

  const response =
  await API.get("/students");

  return response.data;
 }
);

export const addStudent =
createAsyncThunk(
 "students/addStudent",
 async (studentData) => {

  const response =
  await API.post(
   "/students",
   studentData
  );

  return response.data;
 }
);

export const deleteStudent =
createAsyncThunk(
 "students/deleteStudent",
 async (id) => {

  await API.delete(
   `/students/${id}`
  );

  return id;
 }
);

const studentSlice =
createSlice({

 name:"students",

 initialState:{
  data:[],
  loading:false,
  error:null
 },

 reducers:{},

 extraReducers:(builder)=>{

  builder

  .addCase(
   fetchStudents.pending,
   (state)=>{
    state.loading=true;
   }
  )

  .addCase(
   fetchStudents.fulfilled,
   (state,action)=>{
    state.loading=false;
    state.data=action.payload;
   }
  )

  .addCase(
   fetchStudents.rejected,
   (state,action)=>{
    state.loading=false;
    state.error=action.error.message;
   }
  )

  .addCase(
   addStudent.fulfilled,
   (state,action)=>{
    state.data.push(
     action.payload
    );
   }
  )

  .addCase(
   deleteStudent.fulfilled,
   (state,action)=>{
    state.data =
    state.data.filter(
     item =>
     item._id !==
     action.payload
    );
   }
  );
 }
});

export default
studentSlice.reducer;