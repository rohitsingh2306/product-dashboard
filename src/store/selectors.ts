import { createSelector } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { Product } from "../types/product";

// Base selectors
export const selectAllProducts = (state: RootState) => state.products.items;
export const selectFilters = (state: RootState) => state.filters;
export const selectFavorites = (state: RootState) => state.favorites.items;
export const selectSelectedProduct = (state: RootState) =>
  state.products.selectedProduct;
export const selectCategories = (state: RootState) => state.products.categories;
export const selectProductsLoading = (state: RootState) =>
  state.products.loading;
export const selectProductsError = (state: RootState) => state.products.error;

// Memoized selector for filtered and sorted products
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectFilters],
  (products: Product[], filters) => {
    let filtered = [...products];

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter((product) =>
        product.title.toLowerCase().includes(query)
      );
    }

    // Filter by category
    if (filters.category) {
      filtered = filtered.filter(
        (product) => product.category === filters.category
      );
    }

    // Sort by price
    if (filters.sortBy === "price-asc") {
      filtered.sort((a, b) => a.price - b.price);
    } else if (filters.sortBy === "price-desc") {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }
);

// Selector to check if a product is favorited
export const selectIsFavorite = (productId: number) => (state: RootState) => {
  return state.favorites.items.some((item) => item.id === productId);
};
