import {
  createSlice,
  createAsyncThunk
} from "@reduxjs/toolkit";

import API from "../services/api";

export const loginAdmin =
createAsyncThunk(
  "auth/login",
  async (userData, thunkAPI) => {
    try {
      const response =
      await API.post(
        "/auth/login",
        userData
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      return response.data;

    } catch (error) {

      return thunkAPI.rejectWithValue(
        error.response.data.message
      );
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    user: null,
    loading: false,
    error: null
  },

  reducers: {
    logout: (state) => {
      localStorage.removeItem("token");
      state.user = null;
    }
  },

  extraReducers: (builder) => {

    builder

    .addCase(
      loginAdmin.pending,
      (state) => {
        state.loading = true;
      }
    )

    .addCase(
      loginAdmin.fulfilled,
      (state, action) => {
        state.loading = false;
        state.user = action.payload;
      }
    )

    .addCase(
      loginAdmin.rejected,
      (state, action) => {
        state.loading = false;
        state.error = action.payload;
      }
    );
  }
});

export const {
  logout
} = authSlice.actions;

export default authSlice.reducer;