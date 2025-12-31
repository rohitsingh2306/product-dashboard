import React from 'react';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import App from './App';
import productsReducer from './store/slices/productsSlice';
import filtersReducer from './store/slices/filtersSlice';
import favoritesReducer from './store/slices/favoritesSlice';

const createMockStore = () => {
  return configureStore({
    reducer: {
      products: productsReducer,
      filters: filtersReducer,
      favorites: favoritesReducer,
    },
  });
};

test('renders navigation and main content', () => {
  const store = createMockStore();
  render(
    <Provider store={store}>
      <App />
    </Provider>
  );
  
  expect(screen.getByText(/Product Dashboard/i)).toBeInTheDocument();
  expect(screen.getByText(/Products/i)).toBeInTheDocument();
});
