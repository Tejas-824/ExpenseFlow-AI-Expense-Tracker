import { createSlice } from "@reduxjs/toolkit";
import { getUserFromStorage } from "../../utils/getUserFromStorage";

const save = (user) => localStorage.setItem("userInfo", JSON.stringify(user));

const authSlice = createSlice({
  name: "auth",
  initialState: { user: getUserFromStorage() },
  reducers: {
    loginAction: (state, action) => {
      state.user = action.payload;
      save(state.user);
    },
    logoutAction: (state) => {
      state.user = null;
      localStorage.removeItem("userInfo");
    },
    updateUserAction: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      save(state.user);
    },
  },
});

export const { loginAction, logoutAction, updateUserAction } = authSlice.actions;
export default authSlice.reducer;