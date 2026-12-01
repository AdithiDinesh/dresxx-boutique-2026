import { useEffect } from "react";
import { Route, Routes } from "react-router-dom";
import { useDispatch } from "react-redux";
import "./App.css";
import Products from "./Pages/Products";
import View from "./Pages/View";
import Wishlist from "./Pages/Wishlist";
import Cart from "./Pages/Cart";
import Appointments from "./Pages/Appointments";
import ManageInventory from "./Pages/ManageInventory";
import PageNotFound from "./Pages/PageNotFound";
import Footer from "./Components/Footer";
import LiveBackground from "./Components/LiveBackground";
import { fetchWishlist } from "./redux/slices/wishlistSlice";
import { fetchBag } from "./redux/slices/cartSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchWishlist());
    dispatch(fetchBag());
  }, [dispatch]);

  return (
    <div className="d-flex flex-column min-vh-100 position-relative">
      <LiveBackground />
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/products/:id" element={<View />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/manage" element={<ManageInventory />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
