import { Product } from '../types';

const API_BASE_URL = 'https://fakestoreapi.com';

export class ApiService {
  private static async fetchJson<T>(url: string): Promise<T> {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json() as Promise<T>;
  }

  static async getAllProducts(): Promise<Product[]> {
    try {
      const response = await this.fetchJson<Product[]>(`${API_BASE_URL}/products`);
      return response;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  static async getProductById(id: number): Promise<Product> {
    try {
      const response = await this.fetchJson<Product>(`${API_BASE_URL}/products/${id}`);
      return response;
    } catch (error) {
      console.error('Error fetching product:', error);
      throw error;
    }
  }

  static async getCategories(): Promise<string[]> {
    try {
      const response = await this.fetchJson<string[]>(`${API_BASE_URL}/products/categories`);
      return response;
    } catch (error) {
      console.error('Error fetching categories:', error);
      throw error;
    }
  }

  static async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const response = await this.fetchJson<Product[]>(`${API_BASE_URL}/products/category/${category}`);
      return response;
    } catch (error) {
      console.error('Error fetching products by category:', error);
      throw error;
    }
  }

  static async getProductsByCategories(categories: string[]): Promise<Product[]> {
    if (categories.length === 0) {
      return this.getAllProducts();
    }

    try {
      const promises = categories.map(category => this.getProductsByCategory(category));
      const results = await Promise.all(promises);
      
      const productMap = new Map<number, Product>();
      results.forEach(products => {
        products.forEach(product => {
          productMap.set(product.id, product);
        });
      });
      
      return Array.from(productMap.values());
    } catch (error) {
      console.error('Error fetching products by categories:', error);
      throw error;
    }
  }
}
