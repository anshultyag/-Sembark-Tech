import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../index';

const selectProductsState = (state: RootState) => state.products;

export const selectProducts = createSelector(
  [selectProductsState],
  (productsState) => productsState.products
);

export const selectCategories = createSelector(
  [selectProductsState],
  (productsState) => productsState.categories
);

export const selectSelectedCategories = createSelector(
  [selectProductsState],
  (productsState) => productsState.selectedCategories
);

export const selectProductsLoading = createSelector(
  [selectProductsState],
  (productsState) => productsState.loading
);

export const selectProductsError = createSelector(
  [selectProductsState],
  (productsState) => productsState.error
);

export const selectCurrentProduct = createSelector(
  [selectProductsState],
  (productsState) => productsState.currentProduct
);

export const selectProductLoading = createSelector(
  [selectProductsState],
  (productsState) => productsState.productLoading
);

export const selectProductError = createSelector(
  [selectProductsState],
  (productsState) => productsState.productError
);

