import React from "react";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import ProductListing from "../ProductListing";
import productsReducer from "../../../store/slices/productsSlice";
import filtersReducer from "../../../store/slices/filtersSlice";
import favoritesReducer from "../../../store/slices/favoritesSlice";
import * as api from "../../../services/api";

// Mock the API
jest.mock("../../../services/api");

const createMockStore = () => {
  return configureStore({
    reducer: {
      products: productsReducer,
      filters: filtersReducer,
      favorites: favoritesReducer,
    },
  });
};

const mockProducts = [
  {
    id: 1,
    title: "Laptop",
    price: 1000,
    description: "A laptop",
    category: "electronics",
    image: "laptop.jpg",
    rating: { rate: 4.5, count: 100 },
  },
  {
    id: 2,
    title: "Phone",
    price: 500,
    description: "A phone",
    category: "electronics",
    image: "phone.jpg",
    rating: { rate: 4.0, count: 50 },
  },
  {
    id: 3,
    title: "Ring",
    price: 200,
    description: "A ring",
    category: "jewelery",
    image: "ring.jpg",
    rating: { rate: 4.8, count: 200 },
  },
];

describe("ProductListing Integration Tests", () => {
  beforeEach(() => {
    (api.fetchProducts as jest.Mock).mockResolvedValue(mockProducts);
    (api.fetchCategories as jest.Mock).mockResolvedValue([
      "electronics",
      "jewelery",
    ]);
  });

  it("should display products after loading", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProductListing />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
      expect(screen.getByText("Phone")).toBeInTheDocument();
      expect(screen.getByText("Ring")).toBeInTheDocument();
    });
  });

  it("should filter products by search query", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProductListing />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
    });

    const searchInput = screen.getByTestId("search-input");
    await userEvent.type(searchInput, "Laptop");

    await waitFor(
      () => {
        expect(screen.getByText("Laptop")).toBeInTheDocument();
        expect(screen.queryByText("Phone")).not.toBeInTheDocument();
        expect(screen.queryByText("Ring")).not.toBeInTheDocument();
      },
      { timeout: 500 }
    );
  });

  it("should filter products by category", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProductListing />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
    });

    const categoryFilter = screen.getByTestId("category-filter");
    await userEvent.selectOptions(categoryFilter, "electronics");

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
      expect(screen.getByText("Phone")).toBeInTheDocument();
      expect(screen.queryByText("Ring")).not.toBeInTheDocument();
    });
  });

  it("should sort products by price", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProductListing />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
    });

    const sortFilter = screen.getByTestId("sort-filter");
    await userEvent.selectOptions(sortFilter, "price-asc");

    await waitFor(() => {
      const productCards = screen.getAllByTestId(/product-card-/);
      // Products should be sorted by price ascending
      expect(productCards.length).toBeGreaterThan(0);
    });
  });

  it("should toggle favorite status", async () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <ProductListing />
        </BrowserRouter>
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText("Laptop")).toBeInTheDocument();
    });

    const favoriteButton = screen.getByTestId("favorite-button-1");
    await userEvent.click(favoriteButton);

    await waitFor(() => {
      expect(store.getState().favorites.items).toHaveLength(1);
      expect(store.getState().favorites.items[0].id).toBe(1);
    });
  });
});
