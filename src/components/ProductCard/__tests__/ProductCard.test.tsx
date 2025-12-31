import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import ProductCard from "../ProductCard";
import { Product } from "../../../types/product";

const mockProduct: Product = {
  id: 1,
  title: "Test Product",
  price: 99.99,
  description: "Test description",
  category: "electronics",
  image: "test.jpg",
  rating: { rate: 4.5, count: 100 },
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe("ProductCard", () => {
  const mockToggleFavorite = jest.fn();

  beforeEach(() => {
    mockToggleFavorite.mockClear();
  });

  it("should render product information", () => {
    renderWithRouter(
      <ProductCard
        product={mockProduct}
        isFavorite={false}
        onToggleFavorite={mockToggleFavorite}
      />
    );

    expect(screen.getByText("Test Product")).toBeInTheDocument();
    expect(screen.getByText("$99.99")).toBeInTheDocument();
    expect(screen.getByText("electronics")).toBeInTheDocument();
    expect(screen.getByText("4.5")).toBeInTheDocument();
  });

  it("should call onToggleFavorite when favorite button is clicked", () => {
    renderWithRouter(
      <ProductCard
        product={mockProduct}
        isFavorite={false}
        onToggleFavorite={mockToggleFavorite}
      />
    );

    const favoriteButton = screen.getByTestId("favorite-button-1");
    fireEvent.click(favoriteButton);
    expect(mockToggleFavorite).toHaveBeenCalledWith(mockProduct);
  });

  it("should show active state when product is favorited", () => {
    renderWithRouter(
      <ProductCard
        product={mockProduct}
        isFavorite={true}
        onToggleFavorite={mockToggleFavorite}
      />
    );

    const favoriteButton = screen.getByTestId("favorite-button-1");
    expect(favoriteButton).toHaveClass("active");
    expect(favoriteButton).toHaveAttribute(
      "aria-label",
      "Remove from favorites"
    );
  });

  it("should have correct link to product detail page", () => {
    renderWithRouter(
      <ProductCard
        product={mockProduct}
        isFavorite={false}
        onToggleFavorite={mockToggleFavorite}
      />
    );

    const link = screen.getByRole("link");
    expect(link).toHaveAttribute("href", "/product/1");
  });
});
