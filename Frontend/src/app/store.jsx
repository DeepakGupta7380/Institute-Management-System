import { configureStore } from "@reduxjs/toolkit";

import authReducer from "../features/authSlice";
import studentReducer from "../features/studentSlice";
import courseReducer from "../features/courseSlice";
import enrollmentReducer from "../features/enrollmentSlice";
import analyticsReducer from "../features/analyticsSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    students: studentReducer,
    courses: courseReducer,
    enrollments: enrollmentReducer,
    analytics: analyticsReducer
  }
});