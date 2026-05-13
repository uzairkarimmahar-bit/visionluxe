import { collection, getDocs, doc, getDoc, query, where, addDoc, serverTimestamp, orderBy } from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from './firebase';
import { Product } from '../types';

const COLLECTION = 'products';

export const ProductService = {
  async getAll(): Promise<Product[]> {
    try {
      const q = query(collection(db, COLLECTION), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, COLLECTION);
      return [];
    }
  },

  async getById(id: string): Promise<Product | null> {
    try {
      const docRef = doc(db, COLLECTION, id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Product;
      }
      return null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, `${COLLECTION}/${id}`);
      return null;
    }
  },

  async getByCategory(category: string): Promise<Product[]> {
    try {
      const q = query(collection(db, COLLECTION), where('category', '==', category));
      const snapshot = await getDocs(q);
      return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, COLLECTION);
      return [];
    }
  },

  async seedData() {
    const products: Partial<Product>[] = [
      {
        name: "Aviator Classic",
        brand: "Ray-Ban",
        price: 25000,
        originalPrice: 30000,
        description: "The Ray-Ban Aviator Classic sunglasses are a timeless model that combines great aviator styling with exceptional quality, performance and comfort.",
        mainImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Luxury Collection",
        inventory: 10,
        rating: 4.8,
        reviewCount: 124,
        isNewArrival: false,
        isLuxury: true,
        discount: 16,
        createdAt: new Date().toISOString()
      },
      {
        name: "Gucci Square Frame",
        brand: "Gucci",
        price: 75000,
        originalPrice: 85000,
        description: "Bold square frames with the iconic double G logo. A staple for fashion-forward individuals.",
        mainImage: "https://images.unsplash.com/photo-1511499767390-90342f53fb9a?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Women",
        inventory: 5,
        rating: 4.9,
        reviewCount: 42,
        isNewArrival: true,
        isLuxury: true,
        discount: 12,
        createdAt: new Date().toISOString()
      },
      {
        name: "Prada Linea Rossa",
        brand: "Prada",
        price: 50000,
        description: "Dynamic design meets sports performance. Light materials and exceptional lenses for the modern man.",
        mainImage: "https://images.unsplash.com/photo-1509100104048-6373f65cd4a1?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Men",
        inventory: 8,
        rating: 4.7,
        reviewCount: 65,
        isNewArrival: false,
        isLuxury: true,
        createdAt: new Date().toISOString()
      },
      {
        name: "Dior Signature",
        brand: "Dior",
        price: 100000,
        description: "Elegance defined. Oversized cat-eye frames with intricate gold detailing on the temples.",
        mainImage: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Luxury Collection",
        inventory: 3,
        rating: 5.0,
        reviewCount: 28,
        isNewArrival: true,
        isLuxury: true,
        createdAt: new Date().toISOString()
      },
      {
        name: "Versace Medusa",
        brand: "Versace",
        price: 150000,
        description: "Iconic Medusa head medallions on golden temples. For those who want to be noticed.",
        mainImage: "https://images.unsplash.com/photo-1625591339762-430930b1cecb?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Luxury Collection",
        inventory: 2,
        rating: 4.9,
        reviewCount: 15,
        isNewArrival: false,
        isLuxury: true,
        createdAt: new Date().toISOString()
      },
      {
        name: "Giorgio Armani Round",
        brand: "Armani",
        price: 45000,
        description: "Minimalist round frames with titanium accents. Sophistication in simplicity.",
        mainImage: "https://images.unsplash.com/photo-1511499767390-90342f53fb9a?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Men",
        inventory: 6,
        rating: 4.6,
        reviewCount: 38,
        isNewArrival: false,
        isLuxury: false,
        createdAt: new Date().toISOString()
      },
      {
        name: "Oakley Holbrook",
        brand: "Oakley",
        price: 25000,
        description: "Classic design combined with modern Oakley technology. Prizm lenses for better contrast.",
        mainImage: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Unisex",
        inventory: 15,
        rating: 4.8,
        reviewCount: 210,
        isNewArrival: false,
        isLuxury: false,
        createdAt: new Date().toISOString()
      },
      {
        name: "Cartier Santos",
        brand: "Cartier",
        price: 150000,
        originalPrice: 180000,
        description: "Solid gold 18k accents with the iconic Santos screws. The ultimate expression of luxury.",
        mainImage: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "Luxury Collection",
        inventory: 1,
        rating: 5.0,
        reviewCount: 12,
        isNewArrival: true,
        isLuxury: true,
        createdAt: new Date().toISOString()
      },
      {
        name: "Tom Ford Blue Block",
        brand: "Tom Ford",
        price: 55000,
        description: "Elegant frames designed for the digital native. Includes blue light blocking technology.",
        mainImage: "https://images.unsplash.com/photo-1509100104048-6373f65cd4a1?auto=format&fit=crop&q=80&w=800",
        caseImage: "https://images.unsplash.com/photo-1614715838608-dd527c46231d?auto=format&fit=crop&q=80&w=400",
        category: "New Arrivals",
        inventory: 10,
        rating: 4.9,
        reviewCount: 54,
        isNewArrival: true,
        isLuxury: true,
        createdAt: new Date().toISOString()
      }
    ];

    for (const p of products) {
      await addDoc(collection(db, COLLECTION), p);
    }
  }
};
