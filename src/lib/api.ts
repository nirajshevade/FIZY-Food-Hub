import { z } from 'zod';

// API Response schemas
const UserSchema = z.object({
  _id: z.string(),
  fullName: z.string(),
  email: z.string(),
  role: z.string().optional(),
  createdAt: z.string().optional(),
});

const RestaurantSchema = z.object({
  _id: z.string(),
  name: z.string(),
  description: z.string(),
  image_url: z.string().optional(),
  cuisine: z.string(),
  rating: z.number(),
  delivery_time: z.string(),
  min_order: z.number(),
  is_open: z.boolean(),
  createdAt: z.string().optional(),
});

const MenuItemSchema = z.object({
  _id: z.string(),
  restaurant_id: z.string(),
  name: z.string(),
  description: z.string(),
  price: z.number(),
  image_url: z.string().optional(),
  category: z.string().optional(),
  is_available: z.boolean(),
  createdAt: z.string().optional(),
});

const CartItemSchema = z.object({
  _id: z.string(),
  user_id: z.string(),
  restaurant_id: z.object({
    _id: z.string(),
    name: z.string(),
  }),
  menu_item_id: z.object({
    _id: z.string(),
    name: z.string(),
    description: z.string(),
    price: z.number(),
    image_url: z.string().optional(),
  }),
  quantity: z.number(),
  createdAt: z.string().optional(),
});

const OrderItemSchema = z.object({
  menu_item_id: z.object({
    _id: z.string(),
    name: z.string(),
  }),
  quantity: z.number(),
  price: z.number(),
});

const OrderSchema = z.object({
  _id: z.string(),
  user_id: z.string(),
  restaurant_id: z.object({
    _id: z.string(),
    name: z.string(),
    image_url: z.string().optional(),
  }),
  items: z.array(OrderItemSchema),
  total_amount: z.number(),
  delivery_address: z.string(),
  status: z.string(),
  createdAt: z.string().optional(),
});

// Types
export type User = z.infer<typeof UserSchema>;
export type Restaurant = z.infer<typeof RestaurantSchema>;
export type MenuItem = z.infer<typeof MenuItemSchema>;
export type CartItem = z.infer<typeof CartItemSchema>;
export type Order = z.infer<typeof OrderSchema>;

// Base API configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// API Client class
class ApiClient {
  private token: string | null = null;

  setToken(token: string | null) {
    this.token = token;
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const config: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...(this.token && { Authorization: `Bearer ${this.token}` }),
        ...options.headers,
      },
      ...options,
    };

    const response = await fetch(url, config);

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    return await response.json();
  }

  // Auth endpoints
  register(data: { fullName: string; email: string; password: string; role: string }) {
    return this.request<{ _id: string; fullName: string; email: string; token: string }>(
      '/auth/register',
      { method: 'POST', body: JSON.stringify(data) }
    );
  }

  login(data: { email: string; password: string }) {
    return this.request<{ _id: string; fullName: string; email: string; token: string }>(
      '/auth/login',
      { method: 'POST', body: JSON.stringify(data) }
    );
  }

  getMe() {
    return this.request<User>('/auth/me');
  }

  // Restaurant endpoints
  getRestaurants(search?: string) {
    const params = search ? `?search=${encodeURIComponent(search)}` : '';
    return this.request<Restaurant[]>(`/restaurants${params}`);
  }

  getRestaurant(id: string) {
    return this.request<Restaurant>(`/restaurants/${id}`);
  }

  getMenuItems(restaurantId: string) {
    return this.request<MenuItem[]>(`/restaurants/${restaurantId}/menu`);
  }

  // Cart endpoints
  getCart() {
    return this.request<CartItem[]>('/cart');
  }

  getCartCount() {
    return this.request<{ count: number }>('/cart/count');
  }

  addToCart(data: { menu_item_id: string; restaurant_id: string; quantity?: number }) {
    return this.request<CartItem>('/cart', { method: 'POST', body: JSON.stringify(data) });
  }

  updateCartItem(id: string, data: { quantity: number }) {
    return this.request<CartItem>(`/cart/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  removeFromCart(id: string) {
    return this.request<void>(`/cart/${id}`, { method: 'DELETE' });
  }

  clearCart() {
    return this.request<void>('/cart', { method: 'DELETE' });
  }

  // Order endpoints
  createOrder(data: { restaurant_id: string; delivery_address: string; items: Array<{ menu_item_id: string; quantity: number; price: number }> }) {
    return this.request<Order>('/orders', { method: 'POST', body: JSON.stringify(data) });
  }

  getOrders() {
    return this.request<Order[]>('/orders');
  }

  getOrder(id: string) {
    return this.request<Order>(`/orders/${id}`);
  }

  cancelOrder(id: string) {
    return this.request<Order>(`/orders/${id}/cancel`, { method: 'PUT' });
  }

  // Owner endpoints
  getOwnerRestaurants() {
    return this.request<Restaurant[]>('/owner/restaurants');
  }

  createRestaurant(data: { name: string; description: string; cuisine: string; image_url?: string; delivery_time: string; min_order: number; is_open: boolean }) {
    return this.request<Restaurant>('/owner/restaurants', { method: 'POST', body: JSON.stringify(data) });
  }

  updateRestaurant(id: string, data: Partial<{ name: string; description: string; cuisine: string; image_url: string; delivery_time: string; min_order: number; is_open: boolean }>) {
    return this.request<Restaurant>(`/owner/restaurants/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  deleteRestaurant(id: string) {
    return this.request<void>(`/owner/restaurants/${id}`, { method: 'DELETE' });
  }

  createMenuItem(restaurantId: string, data: { name: string; description: string; price: number; category?: string; image_url?: string; is_available: boolean }) {
    return this.request<MenuItem>(`/owner/restaurants/${restaurantId}/menu`, { method: 'POST', body: JSON.stringify(data) });
  }

  updateMenuItem(itemId: string, data: Partial<{ name: string; description: string; price: number; category: string; image_url: string; is_available: boolean }>) {
    return this.request<MenuItem>(`/owner/menu/${itemId}`, { method: 'PUT', body: JSON.stringify(data) });
  }

  deleteMenuItem(itemId: string) {
    return this.request<void>(`/owner/menu/${itemId}`, { method: 'DELETE' });
  }
}

export const api = new ApiClient();

export const setAuthToken = (token: string | null) => {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
  api.setToken(token);
};

export const getAuthToken = () => localStorage.getItem('token');

// Initialize token from localStorage on app start
if (typeof window !== 'undefined') {
  api.setToken(getAuthToken());
}
