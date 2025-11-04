import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './index';
import { CartItem } from '../types';

export * from './selectors/productsSelectors';

const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartItemsMemoized = createSelector(
  [selectCartItems],
  (items: CartItem[]) => items
);

export const selectTotalItems = createSelector(
  [selectCartItems],
  (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }
);

export const selectTotalValue = createSelector(
  [selectCartItems],
  (items: CartItem[]): number => {
    return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }
);

export const selectCartItemCount = createSelector(
  [selectCartItems],
  (items: CartItem[]): number => {
    return items.length;
  }
);

export const selectCartItemById = createSelector(
  [selectCartItems, (state: RootState, productId: number) => productId],
  (items: CartItem[], productId: number): CartItem | undefined => {
    return items.find(item => item.product.id === productId);
  }
);

export const selectIsItemInCart = createSelector(
  [selectCartItems, (state: RootState, productId: number) => productId],
  (items: CartItem[], productId: number): boolean => {
    return items.some(item => item.product.id === productId);
  }
);

export const selectCartItemQuantity = createSelector(
  [selectCartItems, (state: RootState, productId: number) => productId],
  (items: CartItem[], productId: number): number => {
    const item = items.find(item => item.product.id === productId);
    return item ? item.quantity : 0;
  }
);

export const selectCartSubtotal = createSelector(
  [selectCartItems, (state: RootState, productId: number) => productId],
  (items: CartItem[], productId: number): number => {
    const item = items.find(item => item.product.id === productId);
    return item ? item.product.price * item.quantity : 0;
  }
);

export { selectCartItems };
