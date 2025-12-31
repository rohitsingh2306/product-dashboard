# Product Dashboard

A modern, responsive product dashboard built with React, Redux Toolkit, and TypeScript. This application demonstrates proficiency in building frontend applications with state management, API integration, and comprehensive testing.

## Features

- **Product Listing Page**: Displays products in a responsive grid layout
- **Search & Filter**:
  - Debounced search by product title
  - Filter by category
  - Sort by price (ascending/descending)
- **Product Detail Page**: Shows complete product information with favorite functionality
- **Favorites Page**: View and manage favorited products
- **Responsive Design**: Mobile-first, accessible UI
- **Comprehensive Testing**: Unit and integration tests

## Tech Stack

- **React 19** - UI library with functional components and hooks
- **Redux Toolkit** - State management with thunks and selectors
- **TypeScript** - Type-safe development
- **React Router** - Client-side routing
- **Jest & React Testing Library** - Unit and integration testing
- **CSS3** - Custom styling with responsive design

## API

This application uses the [Fake Store API](https://fakestoreapi.com) to fetch product data.

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd product-dashboard
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner in interactive watch mode
- `npm run build` - Builds the app for production to the `build` folder
- `npm run eject` - Ejects from Create React App (one-way operation)

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ProductCard/     # Product card component
│   ├── SearchBar/       # Search input with debouncing
│   ├── FilterBar/       # Category and sort filters
│   ├── Navigation/      # Main navigation bar
│   ├── Loading/         # Loading spinner
│   └── Error/           # Error display component
├── pages/               # Page components
│   ├── ProductListing/  # Main product listing page
│   ├── ProductDetail/   # Individual product detail page
│   └── Favorites/       # Favorites page
├── store/               # Redux store configuration
│   ├── slices/          # Redux slices (products, filters, favorites)
│   ├── selectors.ts     # Memoized selectors
│   ├── hooks.ts         # Typed Redux hooks
│   └── store.ts         # Store configuration
├── services/            # API service layer
│   └── api.ts           # Fake Store API integration
└── types/               # TypeScript type definitions
    └── product.ts       # Product and filter types
```

## State Management

The application uses Redux Toolkit for state management with three main slices:

1. **Products Slice**: Manages product data, loading states, and API calls
2. **Filters Slice**: Handles search query, category filter, and sort options
3. **Favorites Slice**: Manages favorited products

### Redux Thunks

- `loadProducts()` - Fetches all products from the API
- `loadProductById(id)` - Fetches a single product by ID
- `loadCategories()` - Fetches available product categories

### Selectors

- `selectFilteredProducts` - Memoized selector that filters and sorts products based on current filter state
- `selectIsFavorite(productId)` - Checks if a product is in favorites

## Testing

The project includes comprehensive test coverage:

### Unit Tests

- Redux slice tests (`productsSlice.test.ts`, `filtersSlice.test.ts`, `favoritesSlice.test.ts`)
- Selector tests (`selectors.test.ts`)
- Component tests (`ProductCard.test.tsx`, `SearchBar.test.tsx`)

### Integration Tests

- Product listing integration tests (`ProductListing.integration.test.tsx`)
- Favorites page tests (`Favorites.test.tsx`)

Run tests with:

```bash
npm test
```

## Features in Detail

### Search Functionality

- Debounced search input (300ms delay)
- Searches product titles in real-time
- Case-insensitive matching

### Filtering

- Filter by category (dropdown selection)
- Sort by price (ascending/descending)
- Filters can be combined

### Favorites

- Add products to favorites from listing or detail page
- Remove products from favorites
- Persistent favorites stored in Redux state
- Visual indicators for favorited items

## Responsive Design

The application is fully responsive with breakpoints for:

- Mobile devices (< 480px)
- Tablets (480px - 768px)
- Desktop (> 768px)

## Accessibility

- Semantic HTML elements
- ARIA labels for interactive elements
- Keyboard navigation support
- Focus indicators
- Screen reader friendly

## Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deploy to Vercel

1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. Deploy:

```bash
vercel
```

### Deploy to Netlify

1. Build the project:

```bash
npm run build
```

2. Drag and drop the `build` folder to [Netlify Drop](https://app.netlify.com/drop)

Or use Netlify CLI:

```bash
npm i -g netlify-cli
netlify deploy --prod --dir=build
```

## Future Enhancements

- [ ] Add pagination for product listing
- [ ] Implement user authentication
- [ ] Add product reviews and ratings
- [ ] Shopping cart functionality
- [ ] Dark mode theme
- [ ] Local storage persistence for favorites
- [ ] Product comparison feature

## License

This project is created for educational purposes.

## Author

Product Dashboard - React & Redux Toolkit Assignment
