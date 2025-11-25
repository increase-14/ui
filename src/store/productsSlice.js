import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async () => {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    return data.products;
  }
);

export const fetchProductById = createAsyncThunk(
  "products/fetchProductById",
  async (id) => {
    const res = await fetch(`https://dummyjson.com/products/${id}`);
    return await res.json();
  }
);

const productsSlice = createSlice({
  name: "products",
  initialState: {
    items: [],
    filtered: [],
    detail: null,
    loading: false,
    error: null,
    search: "",
    category: "all",
  },

  reducers: {
    setSearch(state, action) {
      state.search = action.payload;
      state.filtered = state.items.filter((p) =>
        p.title.toLowerCase().includes(state.search.toLowerCase())
      );
    },

    setCategory(state, action) {
      state.category = action.payload;

      if (state.category === "all") state.filtered = state.items;
      else
        state.filtered = state.items.filter(
          (p) => p.category === state.category
        );
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.filtered = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch";
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detail = action.payload;
      });
  },
});

export const { setSearch, setCategory } = productsSlice.actions;
export default productsSlice.reducer;
