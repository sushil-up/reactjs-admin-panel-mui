import { configureStore } from "@reduxjs/toolkit";
import AuthReducer from "./reduces/AuthReducer";
import userReducer from "./reduces/UserReducer";

const store = configureStore({
  reducer: { AuthReducer: AuthReducer, userReducer: userReducer },
});

export default store;
