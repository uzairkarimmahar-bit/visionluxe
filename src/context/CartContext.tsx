import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, doc, onSnapshot, setDoc, deleteDoc, updateDoc, query, writeBatch } from 'firebase/firestore';
import { db, auth } from '../services/firebase';
import { CartItem, Product } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  totalAmount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setItems([]);
      return;
    }

    const q = query(collection(db, 'carts', user.uid, 'items'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const itemsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as CartItem));
      setItems(itemsData);
    });

    return unsubscribe;
  }, [user]);

  const addToCart = async (product: Product, quantity: number) => {
    if (!user) return;
    const itemRef = doc(db, 'carts', user.uid, 'items', product.id);
    const existing = items.find(i => i.productId === product.id);
    
    if (existing) {
      await updateDoc(itemRef, { quantity: existing.quantity + quantity });
    } else {
      await setDoc(itemRef, {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        image: product.mainImage,
        quantity,
      });
    }
  };

  const removeFromCart = async (itemId: string) => {
    if (!user) return;
    await deleteDoc(doc(db, 'carts', user.uid, 'items', itemId));
  };

  const updateQuantity = async (itemId: string, quantity: number) => {
    if (!user) return;
    if (quantity <= 0) {
      await removeFromCart(itemId);
    } else {
      await updateDoc(doc(db, 'carts', user.uid, 'items', itemId), { quantity });
    }
  };

  const clearCart = async () => {
    if (!user) return;
    const batch = writeBatch(db);
    items.forEach(item => {
      batch.delete(doc(db, 'carts', user.uid, 'items', item.id));
    });
    await batch.commit();
  };

  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider value={{ items, addToCart, removeFromCart, updateQuantity, clearCart, totalAmount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
