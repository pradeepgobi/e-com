import { createContext, useContext, useState, ReactNode } from "react";

export type Condition = "New" | "Like New" | "Good" | "Fair";

export interface Listing {
  id: string;
  title: string;
  price: number;
  originalPrice: number;
  condition: Condition;
  category: string;
  image: string;
  seller: string;
  sellerAvatar: string;
  timePosted: string;
  description?: string;
}

const INITIAL_LISTINGS: Listing[] = [
  {
    id: "1",
    title: "Calculus: Early Transcendentals 9th Ed",
    price: 45,
    originalPrice: 180,
    condition: "Good",
    category: "Books",
    image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=500&fit=crop&auto=format",
    seller: "Maya Chen",
    sellerAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80&h=80&fit=crop&auto=format",
    timePosted: "2h ago",
    description: "Used for one semester. Some highlighting in chapters 1-3 but otherwise perfect condition.",
  },
  {
    id: "2",
    title: 'MacBook Pro 13" M1 (2021)',
    price: 680,
    originalPrice: 1299,
    condition: "Like New",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=500&fit=crop&auto=format",
    seller: "Jordan Park",
    sellerAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    timePosted: "5h ago",
    description: "Barely used. Battery health at 98%. Comes with original charger and box.",
  },
  {
    id: "3",
    title: "Sony WH-1000XM4 Headphones",
    price: 155,
    originalPrice: 349,
    condition: "Like New",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop&auto=format",
    seller: "Priya Nair",
    sellerAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    timePosted: "1d ago",
    description: "Excellent noise cancellation. Selling because I got earbuds instead.",
  },
  {
    id: "4",
    title: "IKEA Kallax 4×4 Shelf Unit",
    price: 40,
    originalPrice: 85,
    condition: "Good",
    category: "Furniture",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=500&fit=crop&auto=format",
    seller: "Alex Torres",
    sellerAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format",
    timePosted: "2d ago",
    description: "Moving out soon. Pick up only from Men's Hostel Block B.",
  },
  {
    id: "5",
    title: "Canon EOS M50 Mark II + Kit Lens",
    price: 420,
    originalPrice: 699,
    condition: "Good",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=400&h=500&fit=crop&auto=format",
    seller: "Sam Osei",
    sellerAvatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80&h=80&fit=crop&auto=format",
    timePosted: "3d ago",
    description: "Great camera for video projects. Perfect working condition.",
  },
  {
    id: "6",
    title: "Organic Chemistry 5th Ed",
    price: 38,
    originalPrice: 165,
    condition: "Fair",
    category: "Books",
    image: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=500&fit=crop&auto=format",
    seller: "Leila Hassan",
    sellerAvatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=80&h=80&fit=crop&auto=format",
    timePosted: "4d ago",
    description: "Cover is a bit worn but all pages are intact. No missing pages.",
  },
];

interface GlobalContextType {
  listings: Listing[];
  addListing: (listing: Listing) => void;
  removeListing: (id: string) => void;
  cart: Listing[];
  addToCart: (item: Listing) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  wishlist: Set<string>;
  toggleWishlist: (id: string) => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

export function GlobalProvider({ children }: { children: ReactNode }) {
  const [listings, setListings] = useState<Listing[]>(INITIAL_LISTINGS);
  const [cart, setCart] = useState<Listing[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());

  const addListing = (listing: Listing) => setListings(prev => [listing, ...prev]);
  const removeListing = (id: string) => setListings(prev => prev.filter(l => l.id !== id));
  
  const addToCart = (item: Listing) => {
    if (!cart.find(c => c.id === item.id)) {
      setCart(prev => [...prev, item]);
    }
  };
  const removeFromCart = (id: string) => setCart(prev => prev.filter(c => c.id !== id));
  const clearCart = () => setCart([]);

  const toggleWishlist = (id: string) => {
    setWishlist(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <GlobalContext.Provider value={{
      listings, addListing, removeListing,
      cart, addToCart, removeFromCart, clearCart,
      wishlist, toggleWishlist
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobalContext() {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("useGlobalContext must be used within GlobalProvider");
  return context;
}
