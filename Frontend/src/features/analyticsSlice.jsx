import {
 createSlice,
 createAsyncThunk
}
from "@reduxjs/toolkit";

import API from "../services/api.jsx";

export const fetchAnalytics =
createAsyncThunk(
 "analytics/fetch",
 async()=>{

  const [
   courseCount,
   revenue,
   topCourses
  ] =
  await Promise.all([

   API.get(
    "/analytics/course-student-count"
   ),

   API.get(
    "/analytics/revenue"
   ),

   API.get(
    "/analytics/top-courses"
   )

  ]);

  return {

   courseCount:
   courseCount.data,

   revenue:
   revenue.data,

   topCourses:
   topCourses.data
  };
 }
);

const analyticsSlice =
createSlice({

 name:"analytics",

 initialState:{

  courseCount:[],

  revenue:[],

  topCourses:[],

  loading:false,

  error:null
 },

 reducers:{},

 extraReducers:(builder)=>{

  builder

  .addCase(
   fetchAnalytics.pending,
   (state)=>{
    state.loading=true;
   }
  )

  .addCase(
   fetchAnalytics.fulfilled,
   (state,action)=>{

    state.loading=false;

    state.courseCount=
    action.payload.courseCount;

    state.revenue=
    action.payload.revenue;

    state.topCourses=
    action.payload.topCourses;
   }
  )

  .addCase(
   fetchAnalytics.rejected,
   (state,action)=>{

    state.loading=false;

    state.error=
    action.error.message;
   }
  );
 }
});

export default
analyticsSlice.reducer;