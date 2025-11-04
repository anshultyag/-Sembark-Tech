import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './slices/cartSlice';
import productsReducer from './slices/productsSlice';
import notificationReducer from './slices/notificationSlice';
import type { CartState } from './slices/cartSlice';
import type { ProductsState } from './slices/productsSlice';
import type { NotificationState } from './slices/notificationSlice';

export interface RootState {
  cart: CartState;
  products: ProductsState;
  notification: NotificationState;
}

const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productsReducer,
    notification: notificationReducer
  }
});

export type AppDispatch = typeof store.dispatch;
export default store;
