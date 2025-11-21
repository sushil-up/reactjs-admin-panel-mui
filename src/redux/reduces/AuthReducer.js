import { createSlice } from "@reduxjs/toolkit";
export const authReducer = createSlice({
  name: "authReducer",
  initialState: {
    token: null,
  },
  reducers: {
    saveToken: (state, action) => {
      state.token = action.payload;
    },
  },
});

export const { saveToken } = authReducer.actions;

export default authReducer.reducer;
