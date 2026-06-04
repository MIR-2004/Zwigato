export type Role = 'customer' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  phone?: string;
  addresses?: string[];
  createdAt: string;
}

export interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  tags: string[]; // ['organic', 'vegan', 'gluten-free', 'chef-special']
  rating: number;
  reviews?: Review[];
}

export interface Restaurant {
  id: string;
  name: string;
  description: string;
  address: string;
  rating: number;
  cuisines: string[];
  logo: string;
  image: string;
  bannerImage: string;
  menu: MenuItem[];
}

export type OrderStatus = 'pending' | 'preparing' | 'out-for-delivery' | 'delivered' | 'cancelled';

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  restaurantId: string;
  restaurantName: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  trackingStage: number; // 0 = Received, 1 = Preparing, 2 = Out for Delivery, 3 = Delivered
  deliveryAddress: string;
  paymentStatus: 'pending' | 'completed' | 'failed';
  createdAt: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}

export interface Cart {
  customerId: string;
  items: CartItem[];
}
