import React from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { setCategory, setSortBy } from "../../store/slices/filtersSlice";
import { selectCategories } from "../../store/selectors";
import "./FilterBar.css";

const FilterBar: React.FC = () => {
  const dispatch = useAppDispatch();
  const categories = useAppSelector(selectCategories);
  const currentCategory = useAppSelector((state) => state.filters.category);
  const currentSort = useAppSelector((state) => state.filters.sortBy);

  return (
    <div className="filter-bar" data-testid="filter-bar">
      <div className="filter-group">
        <label htmlFor="category-filter" className="filter-label">
          Category:
        </label>
        <select
          id="category-filter"
          value={currentCategory}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          className="filter-select"
          data-testid="category-filter"
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort-filter" className="filter-label">
          Sort by:
        </label>
        <select
          id="sort-filter"
          value={currentSort}
          onChange={(e) =>
            dispatch(
              setSortBy(e.target.value as "price-asc" | "price-desc" | "none")
            )
          }
          className="filter-select"
          data-testid="sort-filter"
        >
          <option value="none">None</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
