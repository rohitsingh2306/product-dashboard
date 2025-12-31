import { configureStore } from "@reduxjs/toolkit";
import productsReducer, {
  loadProducts,
  loadProductById,
  loadCategories,
  clearSelectedProduct,
} from "../productsSlice";
import * as api from "../../../services/api";

// Mock the API
jest.mock("../../../services/api");

describe("productsSlice", () => {
  let store: ReturnType<typeof configureStore>;

  beforeEach(() => {
    store = configureStore({
      reducer: {
        products: productsReducer,
      },
    });
  });

  it("should have initial state", () => {
    const state = store.getState().products;
    expect(state.items).toEqual([]);
    expect(state.selectedProduct).toBeNull();
    expect(state.categories).toEqual([]);
    expect(state.loading).toBe(false);
    expect(state.error).toBeNull();
  });

  it("should handle loadProducts.pending", () => {
    store.dispatch({ type: "products/loadProducts/pending" });
    const state = store.getState().products;
    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
  });

  it("should handle loadProducts.fulfilled", async () => {
    const mockProducts = [
      {
        id: 1,
        title: "Test Product",
        price: 10,
        description: "Test",
        category: "test",
        image: "test.jpg",
        rating: { rate: 4.5, count: 100 },
      },
    ];
    (api.fetchProducts as jest.Mock).mockResolvedValue(mockProducts);

    await store.dispatch(loadProducts());
    const state = store.getState().products;
    expect(state.items).toEqual(mockProducts);
    expect(state.loading).toBe(false);
  });

  it("should handle loadProducts.rejected", async () => {
    const errorMessage = "Failed to fetch products";
    (api.fetchProducts as jest.Mock).mockRejectedValue(new Error(errorMessage));

    await store.dispatch(loadProducts());
    const state = store.getState().products;
    expect(state.error).toBe(errorMessage);
    expect(state.loading).toBe(false);
  });

  it("should handle loadProductById.fulfilled", async () => {
    const mockProduct = {
      id: 1,
      title: "Test Product",
      price: 10,
      description: "Test",
      category: "test",
      image: "test.jpg",
      rating: { rate: 4.5, count: 100 },
    };
    (api.fetchProductById as jest.Mock).mockResolvedValue(mockProduct);

    await store.dispatch(loadProductById(1));
    const state = store.getState().products;
    expect(state.selectedProduct).toEqual(mockProduct);
    expect(state.loading).toBe(false);
  });

  it("should handle loadCategories.fulfilled", async () => {
    const mockCategories = ["electronics", "jewelery"];
    (api.fetchCategories as jest.Mock).mockResolvedValue(mockCategories);

    await store.dispatch(loadCategories());
    const state = store.getState().products;
    expect(state.categories).toEqual(mockCategories);
  });

  it("should handle clearSelectedProduct", () => {
    store.dispatch(clearSelectedProduct());
    const state = store.getState().products;
    expect(state.selectedProduct).toBeNull();
  });
});
