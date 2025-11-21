import { createSlice } from "@reduxjs/toolkit";
export const userReducer = createSlice({
  name: "userReducer",
  initialState: { userData: {} },
  reducers: {
    saveUserData: (state, action) => {
      debugger;
      state.userData = action.payload;
    },
  },
});

export const { saveUserData } = userReducer.actions;

export default userReducer.reducer;
