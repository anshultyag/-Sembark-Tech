# Sambard - Product Store

A modern React TypeScript e-commerce application for product listing, filtering, and cart management built with Redux Toolkit.

## Features

- Product listing with responsive grid view
- Category-based filtering (multiple categories at once)
- URL-based filtering that persists across page refreshes and back button navigation
- Product detail page with dynamic routing (`/product/:id/details`)
- Shopping cart with add/remove functionality
- Real-time popup notifications for cart actions
- Cart totals displayed in footer (always visible)
- Code splitting and lazy loading for optimal performance
- Responsive design with external CSS
- State management using Redux Toolkit
- TypeScript for type safety
- E2E testing with Cypress

## Tech Stack

- **React 18** with TypeScript
- **React Router v6** for navigation
- **Redux Toolkit** for state management
- **@ant-design/icons** for icons
- **Native Fetch API** for API calls
- **Cypress** for E2E testing
- **Create React App** (CRA)

## Project Structure

```
src/
├── components/          # Reusable components (Navigation, Footer, Notification)
├── pages/              # Page components (HomePage, ProductDetailPage, CartPage)
├── store/
│   ├── slices/         # Redux Toolkit slices (cartSlice, productsSlice, notificationSlice)
│   ├── selectors/      # Redux selectors (productsSelectors)
│   ├── utils/          # Utility functions (cartUtils)
│   └── index.ts        # Store configuration
├── services/           # API service layer
├── hooks/              # Custom React hooks (useCartNotifications)
├── styles/             # External CSS files
├── types/              # TypeScript type definitions
└── constants/          # Constants (styles, etc.)
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run E2E tests:

Interactive mode (opens Cypress Test Runner):
```bash
npm run cypress:open
```

Headless mode (for CI/CD):
```bash
npm run cypress:run
```

**Note**: Make sure the development server is running (`npm start`) before running Cypress tests.

## API

This application uses the [Fake Store API](https://fakestoreapi.com/) for product data.

## Redux Store Structure

### Products Slice
- Manages products list, categories, selected categories
- Handles product fetching with async thunks (`fetchCategories`, `fetchProducts`, `fetchProductById`)
- Manages loading and error states
- State: `products`, `categories`, `selectedCategories`, `loading`, `error`, `currentProduct`, `productLoading`, `productError`

### Cart Slice
- Manages cart items
- Handles add, remove, increment, decrement, and update quantity actions
- Tracks last added/removed products for notifications
- State: `items`, `lastAddedProduct`, `lastRemovedProductId`

### Notification Slice
- Manages notification queue
- Supports success, error, and info notification types
- Auto-dismisses after 3 seconds
- State: `notifications[]`

## Key Features Implementation

### Code Splitting
- All page components are lazy-loaded using `React.lazy()`
- Suspense boundaries for loading states
- Separate chunks for each route

### State Management
- All business logic in Redux Toolkit
- Async operations with `createAsyncThunk`
- Memoized selectors using `createSelector` for performance
- Type-safe with TypeScript

### Notifications
- Popup notifications appear when items are added/removed from cart
- Shows product name and quantity updates
- Auto-dismisses after 3 seconds
- Can be manually closed
- Positioned at top-right with slide-in animation

### Styling
- External CSS files for maintainability
- CSS classes instead of inline styles
- Responsive design with media queries
- Ant Design icons for UI elements

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run unit tests
- `npm run cypress:open` - Open Cypress test runner
- `npm run cypress:run` - Run Cypress tests headlessly

## Routes

- `/` - Home page with product listing and filters
- `/product/:id/details` - Product detail page
- `/cart` - Shopping cart page

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

### Adding New Features

1. **Adding a new slice**: Create a new file in `src/store/slices/`
2. **Adding selectors**: Create selectors in `src/store/selectors/` using `createSelector`
3. **Adding API calls**: Add methods to `src/services/api.ts`
4. **Adding components**: Create in `src/components/` or `src/pages/`

### Code Style

- Use functional components with hooks
- TypeScript for all files
- External CSS files (no inline styles)
- Redux Toolkit for state management
- Memoized selectors for derived state

## License

MIT
