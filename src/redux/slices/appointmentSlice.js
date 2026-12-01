import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchAppointments = createAsyncThunk(
  "appointments/fetchAppointments",
  async () => {
    const result = await api.get("/appointments");
    return result.data;
  }
);

export const bookAppointment = createAsyncThunk(
  "appointments/bookAppointment",
  async (appointmentData) => {
    const result = await api.post("/appointments", appointmentData);
    return result.data;
  }
);

export const cancelAppointment = createAsyncThunk(
  "appointments/cancelAppointment",
  async (id) => {
    await api.delete(`/appointments/${id}`);
    return id;
  }
);

export const fetchOrders = createAsyncThunk("appointments/fetchOrders", async () => {
  const result = await api.get("/orders");
  return result.data;
});

export const cancelOrder = createAsyncThunk("appointments/cancelOrder", async (id) => {
  const result = await api.patch(`/orders/${id}`, { status: "Cancelled" });
  return result.data;
});

const appointmentSlice = createSlice({
  name: "appointments",
  initialState: {
    appointments: [],
    orders: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchAppointments.fulfilled, (state, action) => {
      state.appointments = action.payload;
    });
    builder.addCase(bookAppointment.fulfilled, (state, action) => {
      state.appointments.push(action.payload);
    });
    builder.addCase(cancelAppointment.fulfilled, (state, action) => {
      state.appointments = state.appointments.filter((item) => item.id !== action.payload);
    });
    builder.addCase(fetchOrders.fulfilled, (state, action) => {
      state.orders = action.payload;
    });
    builder.addCase(cancelOrder.fulfilled, (state, action) => {
      state.orders = state.orders.map((order) =>
        order.id === action.payload.id ? action.payload : order
      );
    });
  },
});

export default appointmentSlice.reducer;
