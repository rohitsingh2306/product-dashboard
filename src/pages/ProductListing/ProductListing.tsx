import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { loadProducts, loadCategories } from "../../store/slices/productsSlice";
import {
  addToFavorites,
  removeFromFavorites,
} from "../../store/slices/favoritesSlice";
import {
  selectFilteredProducts,
  selectIsFavorite,
  selectProductsLoading,
  selectProductsError,
} from "../../store/selectors";
import ProductCard from "../../components/ProductCard/ProductCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import FilterBar from "../../components/FilterBar/FilterBar";
import Loading from "../../components/Loading/Loading";
import Error from "../../components/Error/Error";
import "./ProductListing.css";

const ProductListing: React.FC = () => {
  const dispatch = useAppDispatch();
  const products = useAppSelector(selectFilteredProducts);
  const loading = useAppSelector(selectProductsLoading);
  const error = useAppSelector(selectProductsError);

  useEffect(() => {
    dispatch(loadProducts());
    dispatch(loadCategories());
  }, [dispatch]);

  const favorites = useAppSelector((state) => state.favorites.items);

  const handleToggleFavorite = (product: any) => {
    const isFavorite = favorites.some((item) => item.id === product.id);
    if (isFavorite) {
      dispatch(removeFromFavorites(product.id));
    } else {
      dispatch(addToFavorites(product));
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <Error message={error} />;
  }

  return (
    <div className="product-listing-page">
      <div className="product-listing-header">
        <h1>Products</h1>
        <SearchBar />
      </div>
      <FilterBar />
      <div className="products-grid" data-testid="products-grid">
        {products.length === 0 ? (
          <div className="no-products" data-testid="no-products">
            <p>No products found. Try adjusting your search or filters.</p>
          </div>
        ) : (
          products.map((product) => {
            const isFavorite = favorites.some((item) => item.id === product.id);
            return (
              <ProductCard
                key={product.id}
                product={product}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
              />
            );
          })
        )}
      </div>
    </div>
  );
};

export default ProductListing;
