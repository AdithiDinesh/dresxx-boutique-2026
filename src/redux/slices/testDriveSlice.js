import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchTestDrives = createAsyncThunk("testDrives/fetchTestDrives", async () => {
  const result = await api.get("/testDrives");
  return result.data;
});

export const bookTestDrive = createAsyncThunk("testDrives/bookTestDrive", async (driveData) => {
  const result = await api.post("/testDrives", driveData);
  return result.data;
});

export const cancelTestDrive = createAsyncThunk("testDrives/cancelTestDrive", async (id) => {
  await api.delete(`/testDrives/${id}`);
  return id;
});

export const fetchOrders = createAsyncThunk("testDrives/fetchOrders", async () => {
  const result = await api.get("/orders");
  return result.data;
});

const testDriveSlice = createSlice({
  name: "testDrives",
  initialState: {
    testDrives: [],
    orders: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchTestDrives.fulfilled, (state, action) => {
      state.testDrives = action.payload;
    });
    builder.addCase(bookTestDrive.fulfilled, (state, action) => {
      state.testDrives.push(action.payload);
    });
    builder.addCase(cancelTestDrive.fulfilled, (state, action) => {
      state.testDrives = state.testDrives.filter((item) => item.id !== action.payload);
    });
    builder.addCase(fetchOrders.fulfilled, (state, action) => {
      state.orders = action.payload;
    });
  },
});

export default testDriveSlice.reducer;
