# Cypress E2E Tests

This directory contains end-to-end tests for the Sambard application using Cypress.

## Test Files

- `homepage.cy.ts` - Tests for the home page including product listing, filtering, and navigation
- `product-detail.cy.ts` - Tests for product detail page including adding to cart
- `cart.cy.ts` - Tests for cart functionality including adding/removing items
- `notifications.cy.ts` - Tests for notification popups when cart actions occur
- `navigation.cy.ts` - Tests for navigation and footer functionality

## Running Tests

### Interactive Mode (Recommended for Development)

```bash
npm run cypress:open
```

This opens the Cypress Test Runner where you can:

- Select individual test files to run
- Watch tests run in real-time
- Debug tests interactively

### Headless Mode (CI/CD)

```bash
npm run cypress:run
```

This runs all tests in headless mode, suitable for CI/CD pipelines.

## Prerequisites

Before running tests, ensure:

1. The development server is running on `http://localhost:3000`
2. All dependencies are installed (`npm install`)

## Test Coverage

### Home Page Tests

- ✅ Display products list
- ✅ Category filtering
- ✅ Multiple category selection
- ✅ Filter persistence in URL
- ✅ Navigation to product detail

### Product Detail Tests

- ✅ Display product information
- ✅ Add to cart functionality
- ✅ Notification display
- ✅ Navigation back to home
- ✅ Invalid product ID handling

### Cart Tests

- ✅ Display cart items
- ✅ Remove items from cart
- ✅ Notification on removal
- ✅ Cart totals calculation
- ✅ Empty cart state
- ✅ Multiple items handling

### Notification Tests

- ✅ Success notification on add
- ✅ Info notification on remove
- ✅ Product name in notification
- ✅ Auto-dismiss after 3 seconds
- ✅ Manual close functionality

### Navigation Tests

- ✅ Navigation bar display
- ✅ Cart count updates
- ✅ Footer totals display
- ✅ Navigation links functionality

## Configuration

The Cypress configuration is in `cypress.config.ts`:

- Base URL: `http://localhost:3000`
- Viewport: 1280x720
- Timeout: 10 seconds
- Screenshots on failure: Enabled

## Best Practices

1. **Use data-testid attributes**: Tests use `data-testid` attributes for reliable element selection
2. **Wait for async operations**: Use `cy.wait()` for API calls and state updates
3. **Isolate tests**: Each test should be independent and not rely on previous test state
4. **Clean up**: Tests handle their own setup and teardown in `beforeEach` hooks

## Troubleshooting

### Tests failing with "Cannot connect to server"

- Ensure the development server is running: `npm start`
- Check that the server is on port 3000

### Flaky tests

- Increase timeout values in `cypress.config.ts`
- Add explicit waits for async operations
- Use `cy.wait()` for network requests

### Notifications not appearing

- Check that notifications are enabled in the app
- Ensure sufficient wait time for state updates
