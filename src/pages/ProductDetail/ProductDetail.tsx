import React, { useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import {
  loadProductById,
  clearSelectedProduct,
} from "../../store/slices/productsSlice";
import {
  addToFavorites,
  removeFromFavorites,
} from "../../store/slices/favoritesSlice";
import {
  selectSelectedProduct,
  selectProductsLoading,
  selectProductsError,
} from "../../store/selectors";
import Loading from "../../components/Loading/Loading";
import Error from "../../components/Error/Error";
import "./ProductDetail.css";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const product = useAppSelector(selectSelectedProduct);
  const loading = useAppSelector(selectProductsLoading);
  const error = useAppSelector(selectProductsError);
  const favorites = useAppSelector((state) => state.favorites.items);
  const isFavorite = product
    ? favorites.some((item) => item.id === product.id)
    : false;

  useEffect(() => {
    if (id) {
      dispatch(loadProductById(parseInt(id)));
    }
    return () => {
      dispatch(clearSelectedProduct());
    };
  }, [id, dispatch]);

  const handleToggleFavorite = () => {
    if (product) {
      if (isFavorite) {
        dispatch(removeFromFavorites(product.id));
      } else {
        dispatch(addToFavorites(product));
      }
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error || !product) {
    return (
      <div className="product-detail-page">
        <Error message={error || "Product not found"} />
        <Link to="/" className="back-link">
          ← Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="product-detail-page">
      <button
        onClick={() => navigate(-1)}
        className="back-button"
        aria-label="Go back"
      >
        ← Back
      </button>
      <div className="product-detail-container">
        <div className="product-detail-image-container">
          <img
            src={product.image}
            alt={product.title}
            className="product-detail-image"
          />
        </div>
        <div className="product-detail-content">
          <div className="product-detail-header">
            <h1>{product.title}</h1>
            <button
              className={`favorite-button-large ${isFavorite ? "active" : ""}`}
              onClick={handleToggleFavorite}
              aria-label={
                isFavorite ? "Remove from favorites" : "Add to favorites"
              }
              data-testid="favorite-button-detail"
            >
              {isFavorite ? "❤️" : "🤍"}
            </button>
          </div>
          <p className="product-detail-category">{product.category}</p>
          <div className="product-detail-rating">
            <span>⭐ {product.rating.rate}</span>
            <span className="rating-count">
              ({product.rating.count} reviews)
            </span>
          </div>
          <div className="product-detail-price">
            ${product.price.toFixed(2)}
          </div>
          <div className="product-detail-description">
            <h2>Description</h2>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
