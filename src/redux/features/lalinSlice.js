import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../lib/api";

export const fetchLalinData = createAsyncThunk(
  "lalin/fetchLalinData",
  async ({ search, tanggal }) => {
    const res = await api.get(`/lalins?tanggal=${tanggal}`);
        console.log("API response:", res.data);
    return res.data;
  }
);

const lalinSlice = createSlice({
  name: "lalin",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    resetData: (state) => {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLalinData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchLalinData.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.data?.rows?.rows || [];
        state.totalPages = action.payload?.data?.total_pages || 1;
        state.currentPage = action.payload?.data?.current_page || 1;
      })
      .addCase(fetchLalinData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { resetData } = lalinSlice.actions;
export default lalinSlice.reducer;
