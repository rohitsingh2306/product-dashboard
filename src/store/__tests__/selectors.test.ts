import { RootState } from "../store";
import { selectFilteredProducts } from "../selectors";
import { Product } from "../../types/product";

const mockProducts: Product[] = [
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

describe("selectors", () => {
  const createMockState = (filters: {
    searchQuery: string;
    category: string;
    sortBy: "price-asc" | "price-desc" | "none";
  }): RootState => ({
    products: {
      items: mockProducts,
      selectedProduct: null,
      categories: ["electronics", "jewelery"],
      loading: false,
      error: null,
    },
    filters: filters,
    favorites: {
      items: [],
    },
  });

  it("should filter products by search query", () => {
    const state = createMockState({
      searchQuery: "Laptop",
      category: "",
      sortBy: "none",
    });
    const filtered = selectFilteredProducts(state);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe("Laptop");
  });

  it("should filter products by category", () => {
    const state = createMockState({
      searchQuery: "",
      category: "electronics",
      sortBy: "none",
    });
    const filtered = selectFilteredProducts(state);
    expect(filtered).toHaveLength(2);
    expect(filtered.every((p) => p.category === "electronics")).toBe(true);
  });

  it("should sort products by price ascending", () => {
    const state = createMockState({
      searchQuery: "",
      category: "",
      sortBy: "price-asc",
    });
    const filtered = selectFilteredProducts(state);
    expect(filtered[0].price).toBe(200);
    expect(filtered[1].price).toBe(500);
    expect(filtered[2].price).toBe(1000);
  });

  it("should sort products by price descending", () => {
    const state = createMockState({
      searchQuery: "",
      category: "",
      sortBy: "price-desc",
    });
    const filtered = selectFilteredProducts(state);
    expect(filtered[0].price).toBe(1000);
    expect(filtered[1].price).toBe(500);
    expect(filtered[2].price).toBe(200);
  });

  it("should combine search and category filters", () => {
    const state = createMockState({
      searchQuery: "Phone",
      category: "electronics",
      sortBy: "none",
    });
    const filtered = selectFilteredProducts(state);
    expect(filtered).toHaveLength(1);
    expect(filtered[0].title).toBe("Phone");
  });
});
