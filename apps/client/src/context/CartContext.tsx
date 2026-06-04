import React, { createContext, useState, useEffect } from 'react';
import { MenuItem, CartItem } from '@gourmet/types';

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  total: number;
  itemCount: number;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Load cart from LocalStorage on init
  useEffect(() => {
    const storedCart = localStorage.getItem('gourmet_cart');
    if (storedCart) {
      try {
        setCartItems(JSON.parse(storedCart));
      } catch (e) {
        // Clear corrupt storage
        localStorage.removeItem('gourmet_cart');
      }
    }
  }, []);

  // Save cart to LocalStorage when changed
  useEffect(() => {
    localStorage.setItem('gourmet_cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (menuItem: MenuItem) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((item) => item.menuItem.id === menuItem.id);
      if (existing) {
        return prevItems.map((item) =>
          item.menuItem.id === menuItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { menuItem, quantity: 1 }];
    });
  };

  const removeFromCart = (itemId: string) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.menuItem.id !== itemId));
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.menuItem.id === itemId
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.menuItem.price * item.quantity, 0);
  const tax = subtotal * 0.08; // 8% tax
  const deliveryFee = subtotal > 0 ? 5.00 : 0.00; // Flat $5 delivery
  const total = subtotal + tax + deliveryFee;
  const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider value={{
      cartItems,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      subtotal,
      tax,
      deliveryFee,
      total,
      itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
};
