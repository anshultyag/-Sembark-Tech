import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, CartItem } from '../../types';

export interface CartState {
  items: CartItem[];
  lastAddedProduct: Product | null;
  lastRemovedProductId: number | null;
}

const initialState: CartState = {
  items: [],
  lastAddedProduct: null,
  lastRemovedProductId: null
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const existingItem = state.items.find(
        item => item.product.id === action.payload.id
      );
      
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          product: action.payload,
          quantity: 1
        });
      }
      state.lastAddedProduct = action.payload;
      state.lastRemovedProductId = null;
    },
    removeFromCart: (state, action: PayloadAction<number>) => {
      const removedItem = state.items.find(item => item.product.id === action.payload);
      state.items = state.items.filter(
        item => item.product.id !== action.payload
      );
      state.lastRemovedProductId = action.payload;
      state.lastAddedProduct = removedItem ? removedItem.product : null;
    },
    incrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        item => item.product.id === action.payload
      );
      if (item) {
        item.quantity += 1;
      }
    },
    decrementQuantity: (state, action: PayloadAction<number>) => {
      const item = state.items.find(
        item => item.product.id === action.payload
      );
      if (item) {
        if (item.quantity > 1) {
          item.quantity -= 1;
        } else {
          state.items = state.items.filter(
            cartItem => cartItem.product.id !== action.payload
          );
        }
      }
    },
    updateQuantity: (state, action: PayloadAction<{ productId: number; quantity: number }>) => {
      const item = state.items.find(
        item => item.product.id === action.payload.productId
      );
      if (item) {
        if (action.payload.quantity > 0) {
          item.quantity = action.payload.quantity;
        } else {
          state.items = state.items.filter(
            cartItem => cartItem.product.id !== action.payload.productId
          );
        }
      }
    },
    clearCart: (state) => {
      state.items = [];
    }
  }
});

export const { 
  addToCart, 
  removeFromCart, 
  incrementQuantity,
  decrementQuantity,
  updateQuantity,
  clearCart 
} = cartSlice.actions;

export default cartSlice.reducer;
