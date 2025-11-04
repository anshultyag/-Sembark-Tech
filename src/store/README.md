# Redux Store Structure

This directory contains the Redux Toolkit store configuration and cart logic.

## Structure

```
store/
├── index.ts              # Store configuration using configureStore
├── types.ts              # Type exports
├── actions.ts            # Action exports (re-exports from slices)
├── selectors.ts          # Memoized selectors using createSelector
├── slices/
│   └── cartSlice.ts      # Cart slice with reducers and actions
└── utils/
    └── cartUtils.ts      # Utility functions for cart calculations
```

## Cart Slice

The cart slice (`cartSlice.ts`) contains:

### Actions:
- `addToCart(product)` - Add a product to cart or increment quantity
- `removeFromCart(productId)` - Remove a product from cart
- `incrementQuantity(productId)` - Increment quantity of a cart item
- `decrementQuantity(productId)` - Decrement quantity (removes if quantity becomes 0)
- `updateQuantity({ productId, quantity })` - Set a specific quantity
- `clearCart()` - Remove all items from cart

### State:
```typescript
{
  items: CartItem[]
}
```

## Selectors

All selectors are memoized using `createSelector` for optimal performance:

- `selectCartItems(state)` - Get all cart items
- `selectTotalItems(state)` - Get total number of items (sum of quantities)
- `selectTotalValue(state)` - Get total cart value
- `selectCartItemCount(state)` - Get number of unique items
- `selectCartItemById(state, productId)` - Get a specific cart item
- `selectIsItemInCart(state, productId)` - Check if product is in cart
- `selectCartItemQuantity(state, productId)` - Get quantity of a product
- `selectCartSubtotal(state, productId)` - Get subtotal for a product

## Usage Example

```typescript
import { useSelector, useDispatch } from 'react-redux';
import { selectTotalItems, selectTotalValue } from '../store/selectors';
import { addToCart, removeFromCart } from '../store/actions';

// In a component
const totalItems = useSelector(selectTotalItems);
const totalValue = useSelector(selectTotalValue);
const dispatch = useDispatch();

// Dispatch actions
dispatch(addToCart(product));
dispatch(removeFromCart(productId));
```

## Utilities

The `cartUtils.ts` file contains pure utility functions for cart calculations:
- `calculateTotalItems()`
- `calculateTotalValue()`
- `calculateItemSubtotal()`
- `isProductInCart()`
- `getProductQuantity()`
- `getCartItemById()`
- `calculateAveragePrice()`
- `getMostExpensiveItem()`
- `getLeastExpensiveItem()`
- `groupItemsByCategory()`
- `calculateTotalByCategory()`
