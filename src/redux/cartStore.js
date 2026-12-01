import { configureStore } from "@reduxjs/toolkit";
import productSlice from "./slices/productSlice";
import wishlistSlice from "./slices/wishlistSlice";
import cartSlice from "./slices/cartSlice";
import appointmentSlice from "./slices/appointmentSlice";
import authSlice from "./slices/authSlice";

const cartStore = configureStore({
  reducer: {
    productReducer: productSlice,
    wishlistReducer: wishlistSlice,
    cartReducer: cartSlice,
    appointmentReducer: appointmentSlice,
    authReducer: authSlice,
  },
});

export default cartStore;
