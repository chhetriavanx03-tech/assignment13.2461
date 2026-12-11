import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  records: [],
  loading: false,
  error: null,
};

const attendanceSlice = createSlice({
  name: "attendance",

  initialState,

  reducers: {
    markAttendance: (state, action) => {
      const newRecord = action.payload;

      const existingRecord = state.records.find(
        (record) =>
          record.studentId === newRecord.studentId &&
          record.subject === newRecord.subject &&
          record.date === newRecord.date
      );

      if (existingRecord) {
        existingRecord.status = newRecord.status;
      } else {
        state.records.push(newRecord);
      }
    },

    updateAttendance: (state, action) => {
      const { id, status } = action.payload;

      const record = state.records.find(
        (item) => item.id === id
      );

      if (record) {
        record.status = status;
      }
    },

    deleteAttendance: (state, action) => {
      state.records = state.records.filter(
        (record) => record.id !== action.payload
      );
    },
  },
});

export const {
  markAttendance,
  updateAttendance,
  deleteAttendance,
} = attendanceSlice.actions;

export default attendanceSlice.reducer;