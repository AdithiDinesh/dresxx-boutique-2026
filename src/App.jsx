import { Route, Routes } from "react-router-dom";
import "./App.css";
import Properties from "./Pages/Properties";
import PropertyDetails from "./Pages/PropertyDetails";
import SavedProperties from "./Pages/SavedProperties";
import Offers from "./Pages/Offers";
import PageNotFound from "./Pages/PageNotFound";
import Footer from "./Components/Footer";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100 bg-light">
      <div className="flex-grow-1">
        <Routes>
          <Route path="/" element={<Properties />} />
          <Route path="/properties/:id" element={<PropertyDetails />} />
          <Route path="/saved" element={<SavedProperties />} />
          <Route path="/offers" element={<Offers />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;
