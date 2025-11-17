/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { UserState } from "@/types/types";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";



export const registerUser = createAsyncThunk(
  "user/registerUser",
  async (user: { name: string; email: string; password: string }) => {
    try {
      const response = await axios.post("/api/users/register", {
        name: user.name,
        email: user.email,
        password: user.password,
      });
      console.log("User registered:", response.data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
);

export const login = createAsyncThunk(
  "user/login",
  async (user: { email: string; password: string },{rejectWithValue}) => {
    try {
      const response = await axios.post("/api/users/login", {
        email: user.email,
        password: user.password,
      });
     
      return response.data;
    } catch (error:any) {
        return rejectWithValue(error.response?.data?.message || "Login failed");
    }
  }
);

const initialState: UserState = {
  user: null,
  token: "",
  loading: true,
  error: '',
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    logout:(state)=>{
        state.user = null;
        state.token = "";
        state.loading = false;
        state.error = null
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(registerUser.rejected, (state,action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(login.pending, (state) => {
        state.loading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.token;
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
        state.error = "Login failed";
      });
  },
});


export const { logout } = userSlice.actions;
export default userSlice.reducer;
