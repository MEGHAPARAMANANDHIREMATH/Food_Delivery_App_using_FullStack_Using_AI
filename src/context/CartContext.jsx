import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem('biteswift_cart');
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
      console.error('Failed to load cart from localStorage', e);
      return [];
    }
  });
  
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Sync cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('biteswift_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage', e);
    }
  }, [cart]);

  // Derived properties: Active restaurant info from first item
  const activeRestaurant = useMemo(() => {
    if (cart.length === 0) return null;
    return {
      id: cart[0].restaurantId,
      name: cart[0].restaurantName
    };
  }, [cart]);

  // Add item to cart
  const addToCart = (item, restaurantInfo) => {
    const itemRestaurantId = item.restaurant_id || item.restaurantId || restaurantInfo?.id;
    const itemRestaurantName = restaurantInfo?.name || "Restaurant";

    setCart((prevCart) => {
      // If cart is not empty, check if adding from the same restaurant
      if (prevCart.length > 0) {
        const currentResId = prevCart[0].restaurantId;
        if (currentResId !== itemRestaurantId) {
          const confirmClear = window.confirm(
            `Start a new order? Adding items from "${itemRestaurantName}" will clear your basket from "${prevCart[0].restaurantName}".`
          );
          
          if (!confirmClear) {
            return prevCart; // Return unchanged
          }
          
          // Clear cart and add the new item
          return [{
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
            restaurantId: itemRestaurantId,
            restaurantName: itemRestaurantName
          }];
        }
      }

      // Add or increment item
      const existingItemIndex = prevCart.findIndex((i) => i.id === item.id);
      if (existingItemIndex > -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + 1
        };
        return updatedCart;
      } else {
        return [
          ...prevCart,
          {
            id: item.id,
            name: item.name,
            price: item.price,
            image: item.image,
            quantity: 1,
            restaurantId: itemRestaurantId,
            restaurantName: itemRestaurantName
          }
        ];
      }
    });
  };

  // Decrement item quantity or remove if quantity is 1
  const removeFromCart = (itemId) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex((i) => i.id === itemId);
      if (existingItemIndex === -1) return prevCart;

      const existingItem = prevCart[existingItemIndex];
      if (existingItem.quantity > 1) {
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...existingItem,
          quantity: existingItem.quantity - 1
        };
        return updatedCart;
      } else {
        return prevCart.filter((i) => i.id !== itemId);
      }
    });
  };

  // Completely remove an item regardless of quantity
  const removeItemFully = (itemId) => {
    setCart((prevCart) => prevCart.filter((i) => i.id !== itemId));
  };

  // Empty the entire cart
  const clearCart = () => {
    setCart([]);
  };

  // Toggle Cart Drawer
  const toggleCartDrawer = () => {
    setIsCartOpen((prev) => !prev);
  };

  const setCartOpen = (isOpen) => {
    setIsCartOpen(isOpen);
  };

  // Compute total item count
  const cartTotalItems = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // Compute total basket price
  const cartTotalCost = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  return (
    <CartContext.Provider
      value={{
        cart,
        isCartOpen,
        activeRestaurant,
        addToCart,
        removeFromCart,
        removeItemFully,
        clearCart,
        toggleCartDrawer,
        setCartOpen,
        cartTotalItems,
        cartTotalCost
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
