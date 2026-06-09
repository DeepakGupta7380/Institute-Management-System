import {
 createSlice,
 createAsyncThunk
}
from "@reduxjs/toolkit";

import API from "../services/api";

export const fetchEnrollments =
createAsyncThunk(
 "enrollments/fetch",
 async()=>{

  const response =
  await API.get(
   "/enrollments"
  );

  return response.data;
 }
);

export const createEnrollment =
createAsyncThunk(
 "enrollments/create",
 async(data)=>{

  const response =
  await API.post(
   "/enrollments",
   data
  );

  return response.data;
 }
);

const enrollmentSlice =
createSlice({

 name:"enrollments",

 initialState:{
  data:[],
  loading:false,
  error:null
 },

 reducers:{},

 extraReducers:(builder)=>{

  builder

  .addCase(
   fetchEnrollments.pending,
   (state)=>{
    state.loading=true;
   }
  )

  .addCase(
   fetchEnrollments.fulfilled,
   (state,action)=>{
    state.loading=false;
    state.data=action.payload;
   }
  )

  .addCase(
   fetchEnrollments.rejected,
   (state,action)=>{
    state.loading=false;
    state.error=action.error.message;
   }
  )

  .addCase(
   createEnrollment.fulfilled,
   (state,action)=>{
    state.data.push(
     action.payload
    );
   }
  );
 }
});

export default
enrollmentSlice.reducer;