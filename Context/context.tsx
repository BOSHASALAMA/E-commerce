'use client'

import { createContext, ReactNode, useState, useContext, useEffect, useCallback } from 'react'
import { Profile, AllProducts } from '@/types'
import { toast } from 'sonner';

export interface CartItem {
  product: AllProducts;
  quantity?: number;
  userId: number;
}

export interface WishlistItem {
  product: AllProducts;
  userId: number;
}

type CartContextType = {
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  cartCount: number;
  handleCart: (itemId: string, profile: Profile | null, product: AllProducts) => Promise<void>;
  clearCart: () => void;
  resetCartCount: () => void;
  wishlist: WishlistItem[];
  setWishlist: React.Dispatch<React.SetStateAction<WishlistItem[]>>;
  handleWishlist: (product: AllProducts) => void;
  profile: Profile | null;
}

export const CartContext = createContext<CartContextType | undefined>(undefined)

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

const saveCartToLocalStorage = (userEmail: string, cart: CartItem[]) => {
  localStorage.setItem(`${userEmail}`, JSON.stringify(cart));
};

const loadCartFromLocalStorage = (userEmail: string): CartItem[] => {
  try {
    const cartData = localStorage.getItem(`${userEmail}`);
    return cartData ? JSON.parse(cartData) : [];
  } catch (error) {
    console.error('Error parsing cart data from localStorage:', error);
    return [];
  }
};

const saveWishlistToLocalStorage = (userEmail: string, wishlist: WishlistItem[]) => {
  localStorage.setItem(`${userEmail}_wishlist`, JSON.stringify(wishlist));
};

const loadWishlistFromLocalStorage = (userEmail: string): WishlistItem[] => {
  try {
    const wishlistData = localStorage.getItem(`${userEmail}_wishlist`);
    return wishlistData ? JSON.parse(wishlistData) : [];
  } catch (error) {
    console.error('Error parsing wishlist data from localStorage:', error);
    return [];
  }
};

export function CartProvider({
  children,
}: {
  children: ReactNode
}) {
  const [cart, setCart] = useState<CartItem[]>([])
  const [wishlist, setWishlist] = useState<WishlistItem[]>([])
  const [currentUserEmail, setCurrentUserEmail] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);

  const cartCount = cart.reduce((total, item) => total + (item.quantity || 1), 0)

  useEffect(() => {
    const updateCurrentUserEmail = () => {
      const userEmail = localStorage.getItem('userEmail');
      if (userEmail) {
        setCurrentUserEmail(userEmail);
      } else {
        setCurrentUserEmail(null);
      }
    };

    updateCurrentUserEmail();

    window.addEventListener('loginStateChanged', updateCurrentUserEmail);
    window.addEventListener('userEmailSet', updateCurrentUserEmail);

    return () => {
      window.removeEventListener('loginStateChanged', updateCurrentUserEmail);
      window.removeEventListener('userEmailSet', updateCurrentUserEmail);
    };
  }, []);

  useEffect(() => {
    if (currentUserEmail !== null) {
      const savedCart = loadCartFromLocalStorage(currentUserEmail);
      setCart(savedCart);
      const savedWishlist = loadWishlistFromLocalStorage(currentUserEmail);
      setWishlist(savedWishlist);
      // Fetch profile if not set
      if (!profile) {
        const fetchProfile = async () => {
          const user = localStorage.getItem('user');
          if (user) {
            try {
              const res = await fetch(`https://api.escuelajs.co/api/v1/auth/profile`, {
                headers: {
                  "Authorization": `Bearer ${JSON.parse(user)}`
                }
              });
              if (res.ok) {
                const result = await res.json();
                setProfile(result);
              }
            } catch (error) {
              console.error('Error fetching profile:', error);
            }
          }
        };
        fetchProfile();
      }
    } else {
      setCart([]);
      setWishlist([]);
      setProfile(null);
    }
  }, [currentUserEmail, profile]);

  useEffect(() => {
    if (currentUserEmail !== null) {
      saveCartToLocalStorage(currentUserEmail, cart);
    }
  }, [cart, currentUserEmail]);

  useEffect(() => {
    if (currentUserEmail !== null) {
      saveWishlistToLocalStorage(currentUserEmail, wishlist);
    }
  }, [wishlist, currentUserEmail]);

  const handleCart = async (itemId: string, profile: Profile | null, product: AllProducts) => {
    if (!profile) {
      console.log('Profile not loaded yet');
      return;
    }
    const newCart = {
      userId: profile.id,
      products: [{ id: itemId }]
    };
    try {
      const res = await fetch('https://fakestoreapi.com/carts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newCart)
      })
      const data = await res.json()
      console.log(data)
      setCart((prev) => {
        const existingItemIndex = prev.findIndex(item => item.product.asin === product.asin && item.userId === profile.id);
        if (existingItemIndex !== -1) {
          // Increment quantity
          const updatedCart = [...prev];
          updatedCart[existingItemIndex] = {
            ...updatedCart[existingItemIndex],
            quantity: (updatedCart[existingItemIndex].quantity || 1) + 1
          };
          return updatedCart;
        } else {
          // Add new item
          return [...prev, { product, userId: profile.id as number, quantity: 1 }];
        }
      })
      console.log(cart)
      toast.success('added successfully')
    } catch (err) {
      console.log('Error adding to cart:', err)
    }finally{
      
    }
  }

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const resetCartCount = useCallback(() => {
    setCart([]);
  }, []);

  const handleWishlist = (product: AllProducts) => {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
      toast.error('Please sign in to add to wishlist');
      return;
    }
    const userId = parseInt(localStorage.getItem('userId') || '0');
    setWishlist((prev) => {
      const existingItemIndex = prev.findIndex(item => item.product && item.product.asin === product.asin && item.userId === userId);
      if (existingItemIndex !== -1) {
        // Remove from wishlist
        const updatedWishlist = [...prev];
        updatedWishlist.splice(existingItemIndex, 1);
        return updatedWishlist;
      } else {
        // Add to wishlist
        return [...prev, { product, userId }];
      }
    });
  };

  return (
    <CartContext.Provider value={{ cart, setCart, cartCount, handleCart, clearCart, resetCartCount, wishlist, setWishlist, handleWishlist, profile }}>
      {children}
    </CartContext.Provider>
  );
}
