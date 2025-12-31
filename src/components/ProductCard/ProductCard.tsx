import React from "react";
import { Link } from "react-router-dom";
import { Product } from "../../types/product";
import "./ProductCard.css";

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <div className="product-card" data-testid={`product-card-${product.id}`}>
      <Link to={`/product/${product.id}`} className="product-card-link">
        <div className="product-card-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-card-image"
          />
        </div>
        <div className="product-card-content">
          <h3 className="product-card-title">{product.title}</h3>
          <p className="product-card-category">{product.category}</p>
          <div className="product-card-footer">
            <span className="product-card-price">
              ${product.price.toFixed(2)}
            </span>
            <div className="product-card-rating">
              <span>⭐</span>
              <span>{product.rating.rate}</span>
              <span className="rating-count">({product.rating.count})</span>
            </div>
          </div>
        </div>
      </Link>
      <button
        className={`favorite-button ${isFavorite ? "active" : ""}`}
        onClick={(e) => {
          e.preventDefault();
          onToggleFavorite(product);
        }}
        aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
        data-testid={`favorite-button-${product.id}`}
      >
        {isFavorite ? "❤️" : "🤍"}
      </button>
    </div>
  );
};

export default ProductCard;
