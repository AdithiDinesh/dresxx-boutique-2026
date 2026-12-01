import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "drsxx_is_admin";

const initialIsAdmin = localStorage.getItem(STORAGE_KEY) === "true";

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAdmin: initialIsAdmin,
  },
  reducers: {
    loginAdmin: (state) => {
      state.isAdmin = true;
      localStorage.setItem(STORAGE_KEY, "true");
    },
    logoutAdmin: (state) => {
      state.isAdmin = false;
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const { loginAdmin, logoutAdmin } = authSlice.actions;
export default authSlice.reducer;
