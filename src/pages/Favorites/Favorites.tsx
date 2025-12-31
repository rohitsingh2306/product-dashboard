import React from "react";
import { Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { removeFromFavorites } from "../../store/slices/favoritesSlice";
import { selectFavorites } from "../../store/selectors";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Favorites.css";

const Favorites: React.FC = () => {
  const dispatch = useAppDispatch();
  const favorites = useAppSelector(selectFavorites);

  const handleToggleFavorite = (product: any) => {
    dispatch(removeFromFavorites(product.id));
  };

  return (
    <div className="favorites-page">
      <div className="favorites-header">
        <h1>Favorites</h1>
        {favorites.length > 0 && (
          <span className="favorites-count">
            {favorites.length} item{favorites.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>
      {favorites.length === 0 ? (
        <div className="no-favorites" data-testid="no-favorites">
          <div className="no-favorites-icon">🤍</div>
          <h2>No favorites yet</h2>
          <p>Start adding products to your favorites to see them here.</p>
          <Link to="/" className="browse-link">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="favorites-grid" data-testid="favorites-grid">
          {favorites.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
