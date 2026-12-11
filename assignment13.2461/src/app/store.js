import { configureStore } from "@reduxjs/toolkit";

import studentReducer from "../features/students/studentSlice";
import attendanceReducer from "../features/attendance/attendanceSlice";
import filterReducer from "../features/filters/filterSlice";

// Custom middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

// Centralized Redux Store
export const store = configureStore({
  reducer: {
    students: studentReducer,
    attendance: attendanceReducer,
    filters: filterReducer,
  },

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware),
});