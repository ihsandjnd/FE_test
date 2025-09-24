import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/authSlice";
import postReducer from "./features/postSlice";
import dashboardReducer from "./features/dashboardSlice";
import lalinReducer from "./features/lalinSlice";
import gerbangReducer from "./features/gerbangSlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    post: postReducer,
    dashboard: dashboardReducer,
    lalin: lalinReducer,
    gerbang: gerbangReducer,
  },
});
