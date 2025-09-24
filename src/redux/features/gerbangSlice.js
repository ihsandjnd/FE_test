import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../../lib/api";

const API_URL = "http://localhost:5000/api/gerbang"; // ganti sesuai API

export const fetchGerbang = createAsyncThunk("gerbang/fetchAll", async () => {
  const res = await api.get("/gerbangs");
  return res.data;
});

export const addGerbang = createAsyncThunk(
  "gerbang/add",
  async (newItem, { rejectWithValue }) => {
    try {
      const res = await api.post("/gerbangs", {
        id: Number(newItem.id),
        IdCabang: Number(newItem.IdCabang),
        NamaGerbang: newItem.NamaGerbang,
        NamaCabang: newItem.NamaCabang,
      });
      return res.data?.data || newItem; // fallback
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const updateGerbang = createAsyncThunk(
  "gerbang/update",
  async ({ id, IdCabang, data }, { rejectWithValue }) => {
    try {
      // Kombinasi PK di URL
      const res = await api.put("/gerbangs", data);
      return res.data?.data || data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

export const deleteGerbang = createAsyncThunk(
  "gerbang/delete",
  async ({ id, IdCabang }, { rejectWithValue }) => {
    try {
      const res = await api.delete("/gerbangs", {
        data: {
          id: id,
          IdCabang: IdCabang,
        },
      });
      return { id, IdCabang };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const gerbangSlice = createSlice({
  name: "gerbang",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // fetch
      .addCase(fetchGerbang.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGerbang.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload?.data?.rows?.rows || [];
      })
      .addCase(fetchGerbang.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      // add
      .addCase(addGerbang.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      // update
      .addCase(updateGerbang.fulfilled, (state, action) => {
        const index = state.items.findIndex((g) => g.id === action.payload.id);
        if (index !== -1) state.items[index] = action.payload;
      })
      // delete
      .addCase(deleteGerbang.fulfilled, (state, action) => {
        const { id, IdCabang } = action.payload;
        state.items = state.items.filter((g) => !(g.id === id && g.IdCabang === IdCabang));
      })
  },
});

export default gerbangSlice.reducer;
