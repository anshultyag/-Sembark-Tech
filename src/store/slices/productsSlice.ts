import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Product } from '../../types';
import { ApiService } from '../../services/api';

export interface ProductsState {
  products: Product[];
  categories: string[];
  selectedCategories: string[];
  loading: boolean;
  error: string | null;
  currentProduct: Product | null;
  productLoading: boolean;
  productError: string | null;
}

const initialState: ProductsState = {
  products: [],
  categories: [],
  selectedCategories: [],
  loading: false,
  error: null,
  currentProduct: null,
  productLoading: false,
  productError: null,
};

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const categories = await ApiService.getCategories();
      return categories;
    } catch (error) {
      return rejectWithValue('Failed to load categories');
    }
  }
);

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (categories: string[], { rejectWithValue }) => {
    try {
      let products: Product[];
      if (categories.length > 0) {
        products = await ApiService.getProductsByCategories(categories);
      } else {
        products = await ApiService.getAllProducts();
      }
      products.sort((a, b) => a.price - b.price);
      return products;
    } catch (error) {
      return rejectWithValue('Failed to load products');
    }
  }
);

export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId: number, { rejectWithValue }) => {
    try {
      const product = await ApiService.getProductById(productId);
      return product;
    } catch (error) {
      return rejectWithValue('Failed to load product');
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSelectedCategories: (state, action: PayloadAction<string[]>) => {
      state.selectedCategories = action.payload;
    },
    toggleCategory: (state, action: PayloadAction<string>) => {
      const category = action.payload;
      if (state.selectedCategories.includes(category)) {
        state.selectedCategories = state.selectedCategories.filter(c => c !== category);
      } else {
        state.selectedCategories.push(category);
      }
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null;
      state.productError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.pending, (state) => {
        state.error = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = action.payload as string;
      })
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(fetchProductById.pending, (state) => {
        state.productLoading = true;
        state.productError = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.productLoading = false;
        state.currentProduct = action.payload;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.productLoading = false;
        state.productError = action.payload as string;
      });
  },
});

export const { setSelectedCategories, toggleCategory, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;

