// src/store/index.ts
import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../store/slice/authslice";
// import другие reducer-ы при необходимости

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // employees: employeesReducer,
    // stores: storesReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
