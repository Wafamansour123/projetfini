import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios"

export const registerUser = createAsyncThunk("Register", async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post("/register", data)
    return res.data 
  } catch(error) {
    return rejectWithValue(error.response?.data?.msg)
  }
})

export const loginUser = createAsyncThunk("login", async (data, { rejectWithValue }) => {
  try {
    const res = await axios.post("/login", data)
    return res.data 
  } catch(error) {
    return rejectWithValue(error.response?.data?.msg)
  }
})

const userSlice = createSlice({
  name: "user",
  initialState: {
    isLoading: false,
    token: localStorage.getItem("token") || null,
    error: false,
    isAuth: Boolean(localStorage.getItem("isAuth")) || false
  },
  reducers: {},
  extraReducers: {
    // registerUser
    [registerUser.pending]: (state) => { state.isLoading = true },
    [registerUser.fulfilled]: (state, action) => {
      state.token = action.payload.token
      state.error = null
      state.isAuth = true
      localStorage.setItem("token", state.token)
      localStorage.setItem("isAuth", state.isAuth)
    },
    [registerUser.rejected]: (state, action) => {
      state.error = action.payload?.error
      state.isAuth = false
    },
    // loginUser
    [loginUser.pending]: (state) => { state.isLoading = true },
    [loginUser.fulfilled]: (state, action) => {
      state.token = action.payload.token
      state.error = null
      state.isAuth = true
      localStorage.setItem("token", state.token)
      localStorage.setItem("isAuth", state.isAuth)
    },
    [loginUser.rejected]: (state, action) => {
      state.error = action.payload.error
      state.isAuth = false
    },
  }
})

export default userSlice.reducer
