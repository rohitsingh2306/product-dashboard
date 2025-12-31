import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import SearchBar from "../SearchBar";
import filtersReducer from "../../../store/slices/filtersSlice";

const createMockStore = () => {
  return configureStore({
    reducer: {
      filters: filtersReducer,
    },
  });
};

describe("SearchBar", () => {
  it("should render search input", () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = screen.getByTestId("search-input");
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute("placeholder", "Search products by title...");
  });

  it("should debounce search query updates", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <SearchBar />
      </Provider>
    );

    const input = screen.getByTestId("search-input");
    await userEvent.type(input, "laptop");

    // Immediately after typing, the state should not be updated yet
    expect(store.getState().filters.searchQuery).toBe("");

    // After debounce delay (300ms), the state should be updated
    await waitFor(
      () => {
        expect(store.getState().filters.searchQuery).toBe("laptop");
      },
      { timeout: 500 }
    );
  });
});
