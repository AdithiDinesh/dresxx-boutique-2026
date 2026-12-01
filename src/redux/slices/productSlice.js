import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { api } from "../../services/api";

export const getAllProducts = createAsyncThunk("products/getAllProducts", async () => {
  const result = await api.get("/dresses");
  return result.data;
});

export const addDress = createAsyncThunk("products/addDress", async (dressData) => {
  const result = await api.post("/dresses", dressData);
  return result.data;
});

export const updateDress = createAsyncThunk("products/updateDress", async ({ id, data }) => {
  const result = await api.patch(`/dresses/${id}`, data);
  return result.data;
});

export const deleteDress = createAsyncThunk("products/deleteDress", async (id) => {
  await api.delete(`/dresses/${id}`);
  return id;
});

export const addDressReview = createAsyncThunk(
  "products/addDressReview",
  async ({ id, reviews }) => {
    const result = await api.patch(`/dresses/${id}`, { reviews });
    return result.data;
  }
);

const applyFilters = (dresses, { search, category, fabric, size, sortBy }) => {
  let filtered = [...dresses];

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.fabric.toLowerCase().includes(q)
    );
  }

  if (category && category !== "All") {
    filtered = filtered.filter((item) => item.category === category);
  }

  if (fabric && fabric !== "All") {
    filtered = filtered.filter((item) => item.fabric === fabric);
  }

  if (size && size !== "All") {
    filtered = filtered.filter((item) => item.sizes?.includes(size));
  }

  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "year-desc") {
    filtered.sort((a, b) => b.year - a.year);
  }

  return filtered;
};

const productSlice = createSlice({
  name: "products",
  initialState: {
    loading: true,
    allProducts: [],
    dummyAllProducts: [],
    filters: {
      search: "",
      category: "All",
      fabric: "All",
      size: "All",
      sortBy: "default",
    },
    error: "",
  },
  reducers: {
    searchProduct: (state, action) => {
      state.filters.search = action.payload;
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    },
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    },
    resetFilters: (state) => {
      state.filters = {
        search: "",
        category: "All",
        fabric: "All",
        size: "All",
        sortBy: "default",
      };
      state.allProducts = [...state.dummyAllProducts];
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getAllProducts.pending, (state) => {
      state.loading = true;
      state.error = "";
    });
    builder.addCase(getAllProducts.fulfilled, (state, action) => {
      state.loading = false;
      state.dummyAllProducts = action.payload;
      state.allProducts = applyFilters(action.payload, state.filters);
      state.error = "";
    });
    builder.addCase(getAllProducts.rejected, (state) => {
      state.loading = false;
      state.allProducts = [];
      state.dummyAllProducts = [];
      state.error =
        "Unable to connect to JSON Server. Make sure `npm run server` is running on port 3000.";
    });
    builder.addCase(addDress.fulfilled, (state, action) => {
      state.dummyAllProducts.push(action.payload);
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    });
    builder.addCase(updateDress.fulfilled, (state, action) => {
      state.dummyAllProducts = state.dummyAllProducts.map((dress) =>
        dress.id === action.payload.id ? action.payload : dress
      );
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    });
    builder.addCase(deleteDress.fulfilled, (state, action) => {
      state.dummyAllProducts = state.dummyAllProducts.filter(
        (dress) => dress.id !== action.payload
      );
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    });
    builder.addCase(addDressReview.fulfilled, (state, action) => {
      state.dummyAllProducts = state.dummyAllProducts.map((dress) =>
        dress.id === action.payload.id ? action.payload : dress
      );
      state.allProducts = applyFilters(state.dummyAllProducts, state.filters);
    });
  },
});

export const { searchProduct, setFilter, resetFilters } = productSlice.actions;
export default productSlice.reducer;
