import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// login via dummyjson
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ username, password }, thunkAPI) => {
    try {
      const res = await axios.post("https://dummyjson.com/auth/login", {
        username,
        password
      }, {
        headers: { "Content-Type": "application/json" }
      });
      const { token, ...user } = res.data;
      localStorage.setItem("token", token);
      return { token, user: res.data };
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
  }
);

const initialState = {
  token: localStorage.getItem("token") || null,
  user: null,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null; state.user = null;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(loginUser.fulfilled, (s, a) => { s.loading = false; s.token = a.payload.token; s.user = a.payload.user; })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.payload || "Login failed"; });
  }
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
