import { useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../store';
import { addNotification } from '../store/slices/notificationSlice';

export const useCartNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();
  const lastAddedProduct = useSelector((state: RootState) => state.cart.lastAddedProduct);
  const lastRemovedProductId = useSelector((state: RootState) => state.cart.lastRemovedProductId);
  const items = useSelector((state: RootState) => state.cart.items);
  const prevLastAddedIdRef = useRef<number | null>(null);
  const prevLastRemovedRef = useRef<number | null>(null);

  useEffect(() => {
    if (lastAddedProduct && lastAddedProduct.id !== prevLastAddedIdRef.current) {
      prevLastAddedIdRef.current = lastAddedProduct.id;
      const existingItem = items.find(item => item.product.id === lastAddedProduct.id);
      const quantity = existingItem ? existingItem.quantity : 1;
      
      dispatch(addNotification({
        message: quantity > 1 
          ? `Quantity updated to ${quantity}` 
          : 'Item added to cart',
        type: 'success',
        productName: lastAddedProduct.title
      }));
    }
  }, [lastAddedProduct, items, dispatch]);

  useEffect(() => {
    if (lastRemovedProductId && lastRemovedProductId !== prevLastRemovedRef.current) {
      prevLastRemovedRef.current = lastRemovedProductId;
      const removedItem = items.find(item => item.product.id === lastRemovedProductId);
      
      if (!removedItem) {
        dispatch(addNotification({
          message: 'Item removed from cart',
          type: 'info'
        }));
      }
    }
  }, [lastRemovedProductId, items, dispatch]);
};
