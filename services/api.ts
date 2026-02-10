import { projectId, publicAnonKey } from "../utils/supabase/info";
import { Product } from "../data/products";
import { OrderData } from "../components/CheckoutForm";
import { createClient } from '@supabase/supabase-js';

const BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-eb969b1a`;

export const supabase = createClient(`https://${projectId}.supabase.co`, publicAnonKey);

export type OrderResponse = {
  id: string;
  status?: string;
  total?: number;
  currency?: string;
  items?: Array<{ productId: string; quantity: number; price?: number }>;
  [key: string]: unknown;
};

const headers = {
  'Content-Type': 'application/json',
  'Authorization': `Bearer ${publicAnonKey}`
};

export const api = {
  async getProducts(): Promise<Product[]> {
    try {
      const response = await fetch(`${BASE_URL}/products`, { headers });
      if (!response.ok) throw new Error('Failed to fetch products');
      const data = await response.json();
      return data;
    } catch (error) {
      console.error("API Error:", error);
      return [];
    }
  },

  async seedProducts(): Promise<void> {
    try {
      const response = await fetch(`${BASE_URL}/seed-products`, { 
        method: 'POST',
        headers 
      });
      if (!response.ok) throw new Error('Failed to seed products');
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },

  async createOrder(orderData: OrderData, items: { productId: string; quantity: number; price?: number }[], total: number): Promise<OrderResponse> {
    try {
      const payload = {
        customer: orderData,
        items,
        total,
        currency: 'USD'
      };
      
      const response = await fetch(`${BASE_URL}/orders`, {
        method: 'POST',
        headers,
        body: JSON.stringify(payload)
      });
      
      if (!response.ok) throw new Error('Failed to create order');
      return await response.json();
    } catch (error) {
      console.error("API Error:", error);
      throw error;
    }
  },

  async signUp(email: string, password: string, name: string, adminCode?: string) {
    const response = await fetch(`${BASE_URL}/signup`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email, password, name, adminCode })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Error al registrarse');
    }
    
    return await response.json();
  },

  async getProfile(userId: string) {
    const response = await fetch(`${BASE_URL}/profile/${userId}`, {
      headers
    });
    if (!response.ok) return null;
    return await response.json();
  },

  async saveProfile(userId: string, data: Record<string, unknown>) {
    const response = await fetch(`${BASE_URL}/profile/${userId}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to save profile');
    return await response.json();
  },

  // Admin Endpoints
  async addProduct(product: Partial<Product>): Promise<unknown> {
    const response = await fetch(`${BASE_URL}/admin/products`, {
      method: 'POST',
      headers,
      body: JSON.stringify(product)
    });
    if (!response.ok) throw new Error('Failed to create product');
    return await response.json();
  },

  async updateProduct(id: string, product: Partial<Product>): Promise<unknown> {
    const response = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(product)
    });
    if (!response.ok) throw new Error('Failed to update product');
    return await response.json();
  },

  async deleteProduct(id: string): Promise<unknown> {
    const response = await fetch(`${BASE_URL}/admin/products/${id}`, {
      method: 'DELETE',
      headers
    });
    if (!response.ok) throw new Error('Failed to delete product');
    return await response.json();
  },

  async getAdminStats(): Promise<unknown> {
    const response = await fetch(`${BASE_URL}/admin/stats`, {
      headers
    });
    if (!response.ok) throw new Error('Failed to fetch stats');
    return await response.json();
  }
};