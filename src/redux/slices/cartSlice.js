import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const fetchBag = createAsyncThunk("cart/fetchBag", async () => {
  const result = await api.get("/bag");
  return result.data;
});

export const addToBag = createAsyncThunk(
  "cart/addToBag",
  async ({ dress, selectedSize = "M" }, { getState }) => {
    const bagId = `${dress.id}_${selectedSize}`;
    const existing = getState().cartReducer.find((item) => item.id === bagId);
    if (existing) {
      const newQty = existing.quantity + 1;
      const totalPrice = Number((newQty * existing.price).toFixed(2));
      const result = await api.patch(`/bag/${existing.id}`, {
        quantity: newQty,
        totalPrice,
      });
      return { updated: true, item: result.data };
    } else {
      const payload = {
        ...dress,
        id: bagId,
        dressId: String(dress.id),
        selectedSize,
        quantity: 1,
        totalPrice: Number(Number(dress.price).toFixed(2)),
      };
      const result = await api.post("/bag", payload);
      return { updated: false, item: result.data };
    }
  }
);

export const incQuantity = createAsyncThunk("cart/incQuantity", async (id, { getState }) => {
  const existing = getState().cartReducer.find((item) => item.id === id);
  if (!existing) return null;
  const newQty = existing.quantity + 1;
  const totalPrice = Number((newQty * existing.price).toFixed(2));
  const result = await api.patch(`/bag/${id}`, {
    quantity: newQty,
    totalPrice,
  });
  return result.data;
});

export const decQuantity = createAsyncThunk("cart/decQuantity", async (id, { getState }) => {
  const existing = getState().cartReducer.find((item) => item.id === id);
  if (!existing) return { removed: false, item: null };
  if (existing.quantity > 1) {
    const newQty = existing.quantity - 1;
    const totalPrice = Number((newQty * existing.price).toFixed(2));
    const result = await api.patch(`/bag/${id}`, {
      quantity: newQty,
      totalPrice,
    });
    return { removed: false, item: result.data };
  } else {
    await api.delete(`/bag/${id}`);
    return { removed: true, id };
  }
});

export const removeBagItem = createAsyncThunk("cart/removeBagItem", async (id) => {
  await api.delete(`/bag/${id}`);
  return id;
});

export const emptyBag = createAsyncThunk("cart/emptyBag", async (_arg, { getState }) => {
  const items = getState().cartReducer;
  await Promise.all(items.map((item) => api.delete(`/bag/${item.id}`)));
  return [];
});

export const placeOrder = createAsyncThunk("cart/placeOrder", async (orderData, { dispatch }) => {
  const result = await api.post("/orders", orderData);
  await dispatch(emptyBag());
  return result.data;
});

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchBag.fulfilled, (_state, action) => {
      return action.payload;
    });
    builder.addCase(addToBag.fulfilled, (state, action) => {
      if (action.payload.updated) {
        return state.map((item) =>
          item.id === action.payload.item.id ? action.payload.item : item
        );
      }
      state.push(action.payload.item);
    });
    builder.addCase(incQuantity.fulfilled, (state, action) => {
      if (!action.payload) return state;
      return state.map((item) => (item.id === action.payload.id ? action.payload : item));
    });
    builder.addCase(decQuantity.fulfilled, (state, action) => {
      if (action.payload.removed) {
        return state.filter((item) => item.id !== action.payload.id);
      }
      if (!action.payload.item) return state;
      return state.map((item) =>
        item.id === action.payload.item.id ? action.payload.item : item
      );
    });
    builder.addCase(removeBagItem.fulfilled, (state, action) => {
      return state.filter((item) => item.id !== action.payload);
    });
    builder.addCase(emptyBag.fulfilled, () => {
      return [];
    });
  },
});

export default cartSlice.reducer;
