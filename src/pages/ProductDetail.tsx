import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ShoppingCart, Heart, ShieldCheck, Clock, ArrowLeft, MapPin } from "lucide-react";
import { useGlobalContext } from "../context/GlobalContext";

const CONDITION_STYLES: Record<string, string> = {
  "New": "bg-emerald-100 text-emerald-700 border border-emerald-200",
  "Like New": "bg-blue-100 text-blue-700 border border-blue-200",
  "Good": "bg-teal-100 text-teal-700 border border-teal-200",
  "Fair": "bg-amber-100 text-amber-700 border border-amber-200",
};

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { listings, addToCart, toggleWishlist, wishlist } = useGlobalContext();
  const [loading, setLoading] = useState(true);
  
  const containerRef = useRef<HTMLDivElement>(null);
  
  const product = listings.find(l => l.id === id);
  const isSaved = product ? wishlist.has(product.id) : false;

  useEffect(() => {
    // Simulate network fetch for the loading state
    const timer = setTimeout(() => {
      setLoading(false);
      if (containerRef.current) {
        gsap.fromTo(
          containerRef.current.children,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
        );
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 px-4 max-w-6xl mx-auto flex gap-8">
        <div className="w-1/2 h-[500px] bg-white/40 animate-pulse rounded-2xl glass-card"></div>
        <div className="w-1/2 space-y-4">
          <div className="h-10 bg-white/40 animate-pulse rounded-lg w-3/4"></div>
          <div className="h-6 bg-white/40 animate-pulse rounded-lg w-1/4"></div>
          <div className="h-32 bg-white/40 animate-pulse rounded-lg w-full mt-8"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
        <button onClick={() => navigate('/browse')} className="text-accent-purple font-bold hover:underline">Return to Browse</button>
      </div>
    );
  }

  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAddToCart = () => {
    addToCart(product);
  };

  const handleBuyNow = () => {
    addToCart(product);
    navigate('/checkout');
  };

  return (
    <div className="pt-28 pb-20 px-4 max-w-6xl mx-auto">
      
      <button 
        onClick={() => navigate('/browse')}
        className="flex items-center gap-2 text-gray-500 hover:text-accent-purple font-bold text-[13px] mb-8 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Browse
      </button>

      <div ref={containerRef} className="flex flex-col lg:flex-row gap-10">
        
        {/* Left: Image Gallery */}
        <div className="w-full lg:w-1/2">
          <div className="glass-card p-2 rounded-2xl bg-white/50 border-white relative group overflow-hidden">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-[400px] md:h-[500px] object-cover rounded-xl transition-transform duration-700 group-hover:scale-105"
            />
            <button 
              onClick={() => toggleWishlist(product.id)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
            >
              <Heart className={`w-6 h-6 ${isSaved ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
            </button>
            <div className="absolute top-6 left-6 flex gap-2">
              <span className={`px-3 py-1.5 rounded-lg text-xs font-extrabold uppercase shadow-sm ${CONDITION_STYLES[product.condition]}`}>
                {product.condition}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Details & Actions */}
        <div className="w-full lg:w-1/2 flex flex-col">
          
          <div className="mb-2">
            <span className="text-accent-purple font-extrabold text-[13px] uppercase tracking-wider">{product.category}</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight mb-4">
            {product.title}
          </h1>
          
          <div className="flex items-end gap-3 mb-6 pb-6 border-b border-gray-200">
            <span className="text-4xl font-black text-gray-900">₹{product.price}</span>
            <span className="text-lg text-gray-400 font-bold line-through mb-1">₹{product.originalPrice}</span>
            <span className="bg-accent-peach text-white px-2 py-0.5 rounded text-xs font-extrabold shadow-sm mb-1.5 ml-2">
              {discount}% OFF
            </span>
          </div>

          <div className="mb-8">
            <h3 className="font-bold text-gray-900 mb-2">Description</h3>
            <p className="text-gray-600 font-medium leading-relaxed text-[15px]">
              {product.description || "No description provided for this item."}
            </p>
          </div>

          {/* Seller Card */}
          <div className="glass-card p-5 bg-white/70 border-white/80 rounded-2xl mb-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={product.sellerAvatar} alt={product.seller} className="w-12 h-12 rounded-full object-cover shadow-sm border-2 border-white" />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-gray-900">{product.seller}</h4>
                  <ShieldCheck className="w-4 h-4 text-accent-teal" />
                  <span className="text-[10px] font-bold text-accent-teal uppercase tracking-wider bg-teal-50 px-1.5 rounded">Verified</span>
                </div>
                <div className="flex items-center gap-3 text-xs font-medium text-gray-500 mt-1">
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3"/> {product.timePosted}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3"/> VIT Campus</span>
                </div>
              </div>
            </div>
            <button className="text-accent-purple font-bold text-sm bg-purple-50 hover:bg-purple-100 px-4 py-2 rounded-lg transition-colors">
              Contact
            </button>
          </div>

          {/* Actions */}
          <div className="mt-auto flex flex-col sm:flex-row gap-4">
            <button 
              onClick={handleAddToCart}
              className="flex-1 glass-card bg-white/80 hover:bg-white text-gray-900 font-bold py-4 rounded-xl text-lg flex items-center justify-center gap-2 shadow-sm transition-all hover:shadow-md border border-gray-200"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button 
              onClick={handleBuyNow}
              className="flex-1 vibrant-button font-bold py-4 rounded-xl text-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
            >
              Buy Now
            </button>
          </div>
          
        </div>
      </div>
      
      {/* Related Products (Mock) */}
      <div className="mt-24">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-8">Related Items</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {listings.filter(l => l.category === product.category && l.id !== product.id).slice(0, 4).map(item => (
            <div key={item.id} onClick={() => navigate(`/product/${item.id}`)} className="glass-card p-2 cursor-pointer group hover:-translate-y-1 transition-all">
              <div className="h-40 bg-gray-100 rounded-lg mb-3 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
              </div>
              <h4 className="font-bold text-[13px] text-gray-900 line-clamp-1">{item.title}</h4>
              <p className="font-black text-accent-purple text-sm mt-1">₹{item.price}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
