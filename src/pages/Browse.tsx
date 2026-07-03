import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { Search, Heart, Clock, SlidersHorizontal } from "lucide-react";
import { useGlobalContext, Condition } from "../context/GlobalContext";

const CONDITION_STYLES: Record<Condition, string> = {
  "New": "bg-emerald-100 text-emerald-700 border border-emerald-200",
  "Like New": "bg-blue-100 text-blue-700 border border-blue-200",
  "Good": "bg-teal-100 text-teal-700 border border-teal-200",
  "Fair": "bg-amber-100 text-amber-700 border border-amber-200",
};

export default function Browse() {
  const navigate = useNavigate();
  const { listings, wishlist, toggleWishlist } = useGlobalContext();
  
  const [activeTab, setActiveTab] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [maxPrice, setMaxPrice] = useState(2000);
  
  const gridRef = useRef<HTMLDivElement>(null);
  const tabs = ["All", "Books", "Electronics", "Furniture", "Clothing", "Sports"];

  const filteredAndSortedListings = useMemo(() => {
    let result = listings;

    // Filter by Category
    if (activeTab !== "All") {
      result = result.filter(l => l.category === activeTab);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(l => l.title.toLowerCase().includes(q) || l.category.toLowerCase().includes(q));
    }

    // Filter by Price
    result = result.filter(l => l.price <= maxPrice);

    // Sort
    result.sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0; // "newest" mock, assuming default array order is newest
    });

    return result;
  }, [listings, activeTab, searchQuery, sortBy, maxPrice]);

  useEffect(() => {
    if (gridRef.current && filteredAndSortedListings.length > 0) {
      const cards = gridRef.current.children;
      gsap.fromTo(
        cards,
        { opacity: 0, scale: 0.95, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.03, ease: "power2.out", clearProps: "all" }
      );
    }
  }, [activeTab, searchQuery, sortBy, maxPrice]);

  return (
    <div className="pt-28 pb-12 px-4 max-w-7xl mx-auto space-y-8 min-h-screen">
      
      {/* Search and Tabs */}
      <div className="flex flex-col lg:flex-row gap-6 items-center justify-between glass-card p-6 border-white/60">
        
        {/* Search */}
        <div className="relative w-full lg:w-[350px] group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="w-5 h-5 text-gray-400 group-focus-within:text-accent-purple transition-colors" />
          </div>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="glass-input w-full pl-12 pr-4 py-3.5 rounded-full text-gray-900 placeholder-gray-500 font-medium"
            placeholder="Search listings..."
          />
        </div>

        {/* Filters & Sort */}
        <div className="flex items-center gap-4 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 [&::-webkit-scrollbar]:hidden">
          
          {/* Price Range */}
          <div className="flex items-center gap-3 bg-white/50 px-4 py-2 rounded-full border border-gray-200 shadow-sm shrink-0">
            <SlidersHorizontal className="w-4 h-4 text-gray-500" />
            <span className="text-xs font-bold text-gray-600">Up to ₹{maxPrice}</span>
            <input 
              type="range" 
              min="0" 
              max="2000" 
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-24 accent-accent-purple"
            />
          </div>

          {/* Sort */}
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-white/50 px-4 py-2.5 rounded-full border border-gray-200 shadow-sm text-sm font-bold text-gray-700 outline-none focus:border-accent-purple shrink-0"
          >
            <option value="newest">Newest First</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

      </div>
      
      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden">
        {tabs.map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2.5 rounded-full text-[13px] font-bold whitespace-nowrap transition-all duration-300 shadow-sm border ${
              activeTab === tab
                ? "bg-accent-purple text-white border-transparent shadow-[0_4px_15px_rgba(139,92,246,0.3)]"
                : "bg-white/60 text-gray-600 border-white/80 hover:bg-white hover:text-gray-900"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      {filteredAndSortedListings.length > 0 ? (
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAndSortedListings.map((item) => {
            const discount = Math.round((1 - item.price / item.originalPrice) * 100);
            const isSaved = wishlist.has(item.id);

            return (
              <div 
                key={item.id} 
                onClick={() => navigate(`/product/${item.id}`)}
                className="glass-card group overflow-hidden cursor-pointer flex flex-col relative h-[420px] p-2 hover:shadow-[0_12px_40px_rgba(31,38,135,0.12)] border-white/70 transition-all hover:-translate-y-1"
              >
                
                {/* Image Container */}
                <div className="relative h-[55%] w-full overflow-hidden bg-gray-100 rounded-xl">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase tracking-widest shadow-sm ${CONDITION_STYLES[item.condition]}`}>
                      {item.condition}
                    </span>
                  </div>
                  
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleWishlist(item.id);
                    }}
                    title="Toggle Wishlist"
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 shadow-md backdrop-blur-md flex items-center justify-center transition-all hover:scale-110 group-hover:text-red-500"
                  >
                    <Heart className={`w-4 h-4 transition-colors ${isSaved ? "fill-red-500 text-red-500" : "text-gray-400"}`} />
                  </button>

                  <div className="absolute bottom-3 right-3">
                    <span className="bg-accent-peach text-white px-2.5 py-1 rounded-full text-[11px] font-extrabold shadow-md">
                      -{discount}%
                    </span>
                  </div>
                </div>

                {/* Content Container */}
                <div className="px-3 pt-4 pb-2 flex flex-col flex-1">
                  <h3 className="text-gray-900 font-extrabold text-[14px] line-clamp-2 leading-snug mb-auto">
                    {item.title}
                  </h3>
                  
                  <div className="mt-3 flex flex-col gap-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xl font-black text-accent-purple group-hover:text-purple-700 transition-colors">
                        ₹{item.price}
                      </span>
                      <span className="text-[13px] text-gray-400 font-bold line-through">
                        ₹{item.originalPrice}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={item.sellerAvatar} alt={item.seller} className="w-6 h-6 rounded-full object-cover shadow-sm" />
                        <span className="text-[12px] text-gray-600 font-bold">{item.seller}</span>
                      </div>
                      <div className="flex items-center gap-1 text-gray-400 font-medium">
                        <Clock className="w-3 h-3" />
                        <span className="text-[11px]">{item.timePosted}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center glass-card bg-white/40">
          <div className="w-16 h-16 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">No results found</h3>
          <p className="text-gray-500 font-medium max-w-sm mx-auto">
            We couldn't find any listings matching your search or filters. Try adjusting them.
          </p>
          <button 
            onClick={() => {
              setSearchQuery("");
              setActiveTab("All");
              setMaxPrice(2000);
            }}
            className="mt-6 text-accent-purple font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

    </div>
  );
}
