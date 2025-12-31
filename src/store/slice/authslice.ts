// src/store/auth.slice.ts
import { createSlice,type PayloadAction } from "@reduxjs/toolkit";
import type { GetCurrentProfile } from "../../types/authSide/auth";

interface AuthState {
  user: GetCurrentProfile | null;
}

const initialState: AuthState = {
  user: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<GetCurrentProfile | null>) {
      state.user = action.payload;
    },
    logout(state) {
      state.user = null;
    },
  },
});

export const { setUser, logout } = authSlice.actions;
export default authSlice.reducer;
