import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import Favorites from "../Favorites";
import favoritesReducer from "../../../store/slices/favoritesSlice";
import { Product } from "../../../types/product";

const createMockStore = (initialFavorites: Product[] = []) => {
  return configureStore({
    reducer: {
      favorites: favoritesReducer,
    },
    preloadedState: {
      favorites: {
        items: initialFavorites,
      },
    },
  });
};

const mockProduct: Product = {
  id: 1,
  title: "Test Product",
  price: 99.99,
  description: "Test description",
  category: "electronics",
  image: "test.jpg",
  rating: { rate: 4.5, count: 100 },
};

describe("Favorites", () => {
  it("should display empty state when no favorites", () => {
    const store = createMockStore();
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Favorites />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByTestId("no-favorites")).toBeInTheDocument();
    expect(screen.getByText("No favorites yet")).toBeInTheDocument();
  });

  it("should display favorite products", () => {
    const store = createMockStore([mockProduct]);
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Favorites />
        </BrowserRouter>
      </Provider>
    );

    expect(screen.getByTestId("favorites-grid")).toBeInTheDocument();
    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("1 item")).toBeInTheDocument();
  });

  it("should remove product from favorites when favorite button is clicked", async () => {
    const store = createMockStore([mockProduct]);
    render(
      <Provider store={store}>
        <BrowserRouter>
          <Favorites />
        </BrowserRouter>
      </Provider>
    );

    const favoriteButton = screen.getByTestId("favorite-button-1");
    await userEvent.click(favoriteButton);

    expect(store.getState().favorites.items).toHaveLength(0);
  });
});
