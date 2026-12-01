import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

const getDressId = (item) => String(item.dressId || item.id);

export const fetchWishlist = createAsyncThunk("wishlist/fetchWishlist", async () => {
  const result = await api.get("/wishlist");
  return result.data;
});

export const addToWishlist = createAsyncThunk(
  "wishlist/addToWishlist",
  async (dress, { getState, rejectWithValue }) => {
    const targetDressId = String(dress.id);
    const localMatch = getState().wishlistReducer.find(
      (item) => getDressId(item) === targetDressId
    );
    if (localMatch) {
      return rejectWithValue("Already in wishlist");
    }

    const { data: serverList } = await api.get("/wishlist");
    if (serverList.some((item) => getDressId(item) === targetDressId)) {
      return rejectWithValue("Already in wishlist");
    }

    const payload = { ...dress, dressId: targetDressId };
    delete payload.id;
    const result = await api.post("/wishlist", payload);
    return result.data;
  }
);

export const removeWishlistItem = createAsyncThunk(
  "wishlist/removeWishlistItem",
  async (wishlistRecordId) => {
    await api.delete(`/wishlist/${wishlistRecordId}`);
    return String(wishlistRecordId);
  }
);

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState: [],
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchWishlist.fulfilled, (_state, action) => {
      return action.payload;
    });
    builder.addCase(addToWishlist.fulfilled, (state, action) => {
      const targetDressId = getDressId(action.payload);
      const existing = state.find((item) => getDressId(item) === targetDressId);
      if (!existing) {
        state.push(action.payload);
      }
    });
    builder.addCase(removeWishlistItem.fulfilled, (state, action) => {
      return state.filter((item) => String(item.id) !== String(action.payload));
    });
  },
});

export default wishlistSlice.reducer;
