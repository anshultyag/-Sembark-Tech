import { CartItem, Product } from '../../types';

export const calculateTotalItems = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + item.quantity, 0);
};

export const calculateTotalValue = (items: CartItem[]): number => {
  return items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
};

export const calculateItemSubtotal = (item: CartItem): number => {
  return item.product.price * item.quantity;
};

export const isProductInCart = (items: CartItem[], productId: number): boolean => {
  return items.some(item => item.product.id === productId);
};

export const getProductQuantity = (items: CartItem[], productId: number): number => {
  const item = items.find(item => item.product.id === productId);
  return item ? item.quantity : 0;
};

export const getCartItemById = (items: CartItem[], productId: number): CartItem | undefined => {
  return items.find(item => item.product.id === productId);
};

export const calculateAveragePrice = (items: CartItem[]): number => {
  if (items.length === 0) return 0;
  const totalValue = calculateTotalValue(items);
  const totalItems = calculateTotalItems(items);
  return totalValue / totalItems;
};

export const getMostExpensiveItem = (items: CartItem[]): CartItem | null => {
  if (items.length === 0) return null;
  return items.reduce((max, item) => {
    const currentValue = calculateItemSubtotal(item);
    const maxValue = calculateItemSubtotal(max);
    return currentValue > maxValue ? item : max;
  });
};

export const getLeastExpensiveItem = (items: CartItem[]): CartItem | null => {
  if (items.length === 0) return null;
  return items.reduce((min, item) => {
    const currentValue = calculateItemSubtotal(item);
    const minValue = calculateItemSubtotal(min);
    return currentValue < minValue ? item : min;
  });
};

export const groupItemsByCategory = (items: CartItem[]): Record<string, CartItem[]> => {
  return items.reduce((acc, item) => {
    const category = item.product.category;
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, CartItem[]>);
};

export const calculateTotalByCategory = (items: CartItem[], category: string): number => {
  const categoryItems = items.filter(item => item.product.category === category);
  return calculateTotalValue(categoryItems);
};
