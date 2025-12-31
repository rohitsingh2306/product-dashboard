import { configureStore } from "@reduxjs/toolkit";
import filtersReducer, {
  setSearchQuery,
  setCategory,
  setSortBy,
  clearFilters,
} from "../filtersSlice";

describe("filtersSlice", () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        filters: filtersReducer,
      },
    });
  });

  it("should have initial state", () => {
    const state = store.getState().filters;
    expect(state.searchQuery).toBe("");
    expect(state.category).toBe("");
    expect(state.sortBy).toBe("none");
  });

  it("should handle setSearchQuery", () => {
    store.dispatch(setSearchQuery("test query"));
    const state = store.getState().filters;
    expect(state.searchQuery).toBe("test query");
  });

  it("should handle setCategory", () => {
    store.dispatch(setCategory("electronics"));
    const state = store.getState().filters;
    expect(state.category).toBe("electronics");
  });

  it("should handle setSortBy", () => {
    store.dispatch(setSortBy("price-asc"));
    const state = store.getState().filters;
    expect(state.sortBy).toBe("price-asc");

    store.dispatch(setSortBy("price-desc"));
    expect(store.getState().filters.sortBy).toBe("price-desc");
  });

  it("should handle clearFilters", () => {
    store.dispatch(setSearchQuery("test"));
    store.dispatch(setCategory("electronics"));
    store.dispatch(setSortBy("price-asc"));

    store.dispatch(clearFilters());
    const state = store.getState().filters;
    expect(state.searchQuery).toBe("");
    expect(state.category).toBe("");
    expect(state.sortBy).toBe("none");
  });
});
