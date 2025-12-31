import React, { useState, useEffect } from "react";
import { useAppDispatch } from "../../store/hooks";
import { setSearchQuery } from "../../store/slices/filtersSlice";
import "./SearchBar.css";

const SearchBar: React.FC = () => {
  const [localQuery, setLocalQuery] = useState("");
  const dispatch = useAppDispatch();

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      dispatch(setSearchQuery(localQuery));
    }, 300);

    return () => clearTimeout(debounceTimer);
  }, [localQuery, dispatch]);

  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search products by title..."
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        className="search-input"
        aria-label="Search products"
        data-testid="search-input"
      />
      <span className="search-icon">🔍</span>
    </div>
  );
};

export default SearchBar;
