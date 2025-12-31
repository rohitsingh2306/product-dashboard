export interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
}

export interface FilterState {
  searchQuery: string;
  category: string;
  sortBy: "price-asc" | "price-desc" | "none";
}
