import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Heart, HeartCrack, ShoppingCart } from "lucide-react";
import { useGlobalContext, Condition } from "../context/GlobalContext";

const CONDITION_STYLES: Record<Condition, string> = {
  "New": "bg-emerald-100 text-emerald-700 border border-emerald-200",
  "Like New": "bg-blue-100 text-blue-700 border border-blue-200",
  "Good": "bg-teal-100 text-teal-700 border border-teal-200",
  "Fair": "bg-amber-100 text-amber-700 border border-amber-200",
};

export default function Wishlist() {
  const navigate = useNavigate();
  const { wishlist, listings, toggleWishlist, addToCart } = useGlobalContext();
  const listRef = useRef<HTMLDivElement>(null);

  const savedItems = listings.filter(item => wishlist.has(item.id));

  useEffect(() => {
    if (listRef.current && savedItems.length > 0) {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [savedItems.length]);

  if (savedItems.length === 0) {
    return (
      <div className="pt-32 pb-12 px-4 max-w-5xl mx-auto text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-white/60 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <HeartCrack className="w-10 h-10 text-gray-400" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Your Wishlist is Empty</h1>
        <p className="text-gray-500 font-medium mb-8 max-w-sm">
          You haven't saved any items yet. Tap the heart icon on items you love to save them here.
        </p>
        <button 
          onClick={() => navigate('/browse')}
          className="vibrant-button px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
        >
          Discover Items
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-12 px-4 max-w-6xl mx-auto min-h-screen">
      
      <div className="flex items-center gap-3 mb-8">
        <Heart className="w-8 h-8 text-red-500 fill-red-500" />
        <h1 className="text-3xl font-extrabold text-gray-900">Your Saved Items</h1>
      </div>

      <div ref={listRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {savedItems.map(item => (
          <div key={item.id} className="glass-card group overflow-hidden flex flex-col relative h-[380px] p-2 hover:shadow-lg border-white/70 bg-white/40">
            
            <div 
              onClick={() => navigate(`/product/${item.id}`)}
              className="relative h-[60%] w-full overflow-hidden bg-gray-100 rounded-xl cursor-pointer"
            >
              <img 
                src={item.image} 
                alt={item.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span className={`px-2 py-1 rounded text-[10px] font-extrabold uppercase shadow-sm ${CONDITION_STYLES[item.condition]}`}>
                  {item.condition}
                </span>
              </div>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  toggleWishlist(item.id);
                }}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow-sm flex items-center justify-center hover:bg-white"
              >
                <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              </button>
            </div>

            <div className="px-3 pt-3 flex flex-col flex-1">
              <h3 
                onClick={() => navigate(`/product/${item.id}`)}
                className="text-gray-900 font-bold text-[14px] line-clamp-2 leading-snug cursor-pointer hover:text-accent-purple transition-colors mb-auto"
              >
                {item.title}
              </h3>
              
              <div className="mt-2 flex items-center justify-between">
                <span className="text-lg font-black text-accent-purple">₹{item.price}</span>
                
                <button 
                  onClick={() => addToCart(item)}
                  className="flex items-center gap-1.5 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-xs font-bold hover:bg-gray-800 transition-colors shadow-sm"
                >
                  <ShoppingCart className="w-3.5 h-3.5"/> Add
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
