import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer, {
  addToFavorites,
  removeFromFavorites,
  clearFavorites,
} from "../favoritesSlice";
import { Product } from "../../../types/product";

const mockProduct: Product = {
  id: 1,
  title: "Test Product",
  price: 10,
  description: "Test",
  category: "test",
  image: "test.jpg",
  rating: { rate: 4.5, count: 100 },
};

describe("favoritesSlice", () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        favorites: favoritesReducer,
      },
    });
  });

  it("should have initial state", () => {
    const state = store.getState().favorites;
    expect(state.items).toEqual([]);
  });

  it("should handle addToFavorites", () => {
    store.dispatch(addToFavorites(mockProduct));
    const state = store.getState().favorites;
    expect(state.items).toHaveLength(1);
    expect(state.items[0]).toEqual(mockProduct);
  });

  it("should not add duplicate favorites", () => {
    store.dispatch(addToFavorites(mockProduct));
    store.dispatch(addToFavorites(mockProduct));
    const state = store.getState().favorites;
    expect(state.items).toHaveLength(1);
  });

  it("should handle removeFromFavorites", () => {
    store.dispatch(addToFavorites(mockProduct));
    store.dispatch(removeFromFavorites(1));
    const state = store.getState().favorites;
    expect(state.items).toHaveLength(0);
  });

  it("should handle clearFavorites", () => {
    store.dispatch(addToFavorites(mockProduct));
    store.dispatch(addToFavorites({ ...mockProduct, id: 2 }));
    store.dispatch(clearFavorites());
    const state = store.getState().favorites;
    expect(state.items).toHaveLength(0);
  });
});
