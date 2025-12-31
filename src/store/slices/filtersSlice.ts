import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { FilterState } from "../../types/product";

const initialState: FilterState = {
  searchQuery: "",
  category: "",
  sortBy: "none",
};

const filtersSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setCategory: (state, action: PayloadAction<string>) => {
      state.category = action.payload;
    },
    setSortBy: (
      state,
      action: PayloadAction<"price-asc" | "price-desc" | "none">
    ) => {
      state.sortBy = action.payload;
    },
    clearFilters: (state) => {
      state.searchQuery = "";
      state.category = "";
      state.sortBy = "none";
    },
  },
});

export const { setSearchQuery, setCategory, setSortBy, clearFilters } =
  filtersSlice.actions;
export default filtersSlice.reducer;
