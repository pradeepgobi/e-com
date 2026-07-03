import { useEffect, useRef } from "react";
import gsap from "gsap";
import { 
  TrendingUp, Shield, Tag, Monitor, Clock, 
  Heart, CheckCircle, Package, Dumbbell, Sofa, 
  Shirt, BookOpen, ChevronRight 
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const FEATURED = {
  title: 'MacBook Pro 13" M1 (2021)',
  category: "Electronics",
  image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80",
};

const RECENT = [
  { id: 1, title: "Calculus 9th Ed", price: 45, seller: "Maya Chen", cat: "Books", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80", avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=80" },
  { id: 2, title: "Sony WH-1000XM4", price: 155, seller: "Priya Nair", cat: "Electronics", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80" },
  { id: 3, title: "IKEA Kallax 4x4", price: 40, seller: "Alex Torres", cat: "Furniture", img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80" },
  { id: 4, title: "Canon EOS M50", price: 420, seller: "Sam Osei", cat: "Electronics", img: "https://images.unsplash.com/photo-1502920514313-52581002a659?w=400&q=80", avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=80" },
];

const CATEGORIES = [
  { name: "Electronics", count: "13.5k", sub: "MacBooks, iPads", icon: Monitor, color: "text-blue-500", bg: "bg-blue-100" },
  { name: "Books", count: "18.2k", sub: "Textbooks, Notes", icon: BookOpen, color: "text-green-500", bg: "bg-green-100" },
  { name: "Furniture", count: "4.2k", sub: "Desks, Chairs", icon: Sofa, color: "text-amber-500", bg: "bg-amber-100" },
  { name: "Clothing", count: "8.9k", sub: "Jackets, Vintage", icon: Shirt, color: "text-pink-500", bg: "bg-pink-100" },
];

export default function Dashboard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll('.animate-up');
      gsap.fromTo(
        cards,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power4.out", delay: 0.2 }
      );
    }
  }, []);

  return (
    <div ref={containerRef} className="pt-28 pb-12 px-4 max-w-7xl mx-auto space-y-6">
      
      {/* ── TOP ROW: 3 Columns ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* CARD 1: Platform Stats */}
        <div className="lg:col-span-4 xl:col-span-3 glass-card p-6 flex flex-col justify-between animate-up">
          <div>
            <h3 className="text-sm text-gray-500 font-bold mb-2 uppercase tracking-wide">Platform Stats</h3>
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-extrabold text-gray-900">
                64%
              </span>
              <span className="text-xs text-gray-500 font-medium leading-tight">Total<br/>Activity</span>
            </div>
            
            {/* Progress bar */}
            <div className="h-2 w-full bg-gray-200 rounded-full flex overflow-hidden mb-8 shadow-inner">
              <div className="w-[40%] bg-accent-purple" />
              <div className="w-[30%] bg-accent-teal" />
              <div className="w-[15%] bg-accent-peach" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: Tag, color: "text-accent-purple", bg: "bg-purple-100", val: "8", label: "Active" },
              { icon: Shield, color: "text-accent-teal", bg: "bg-teal-100", val: "12", label: "Verified" },
              { icon: TrendingUp, color: "text-accent-peach", bg: "bg-orange-100", val: "14", label: "Sold" },
            ].map((s, i) => (
              <div key={i} className="bg-white/50 rounded-2xl p-3 flex flex-col items-center justify-center border border-white/60 shadow-sm">
                <div className={`w-8 h-8 rounded-full ${s.bg} flex items-center justify-center mb-2 shadow-sm`}>
                  <s.icon className={`w-4 h-4 ${s.color}`} />
                </div>
                <span className="text-gray-900 font-bold text-sm">{s.val}</span>
                <span className="text-[10px] text-gray-500 font-medium">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* CARD 2: Featured Listing Hero */}
        <div className="lg:col-span-8 xl:col-span-5 glass-card relative overflow-hidden flex flex-col justify-end min-h-[300px] animate-up group p-4">
          <img 
            src={FEATURED.image} 
            alt="Featured" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          <div className="absolute top-4 left-4 flex gap-2 z-10">
            <span className="px-3 py-1 rounded-full bg-white/80 text-accent-purple shadow-sm text-xs font-extrabold backdrop-blur-md">
              Featured
            </span>
            <span className="px-3 py-1 rounded-full bg-white/80 text-gray-700 shadow-sm text-xs font-extrabold backdrop-blur-md">
              Discount
            </span>
          </div>

          <div className="relative z-10 p-5 bg-white/85 backdrop-blur-xl rounded-2xl border border-white/60 shadow-lg">
            <h2 className="text-xl font-bold text-gray-900 mb-1">{FEATURED.title}</h2>
            <p className="text-xs text-gray-600 mb-4 line-clamp-2 font-medium">
              Premium condition, barely used. Perfect for your daily college tasks and heavy loads.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-extrabold text-accent-purple">₹56,000</span>
              <button 
                onClick={() => navigate('/browse')}
                className="bg-gray-900 hover:bg-gray-800 text-white px-5 py-2.5 rounded-full font-bold text-xs transition-colors shadow-md"
              >
                View Offer
              </button>
            </div>
          </div>
        </div>

        {/* CARD 3: Activity Chart */}
        <div className="lg:col-span-12 xl:col-span-4 glass-card p-6 flex flex-col animate-up">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-sm text-gray-500 font-bold mb-2 uppercase tracking-wide">Activity</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-extrabold text-gray-900">24.9</span>
                <span className="text-[10px] text-gray-500 font-medium">Hours<br/>spent</span>
              </div>
            </div>
            <span className="bg-white/60 px-3 py-1.5 text-xs font-bold text-gray-600 rounded-full shadow-sm">
              Last 7 days
            </span>
          </div>
          
          <div className="mt-auto flex items-end justify-between gap-3 h-32 px-2">
            {[30, 45, 25, 60, 40, 90, 50].map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                <div 
                  className="w-full rounded-full transition-all duration-300 bg-gray-200 group-hover/bar:bg-accent-purple group-hover/bar:shadow-[0_4px_10px_rgba(139,92,246,0.4)] cursor-pointer" 
                  style={{ height: `${h}%` }} 
                />
                <span className="text-[10px] font-bold text-gray-400 group-hover/bar:text-accent-purple">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* ── BOTTOM ROW ── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Recent Listings (Horizontal Scroll) */}
        <div className="lg:col-span-8 animate-up glass-card p-6">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl text-gray-900 font-extrabold">Recent Listings</h3>
            <button onClick={() => navigate('/browse')} className="text-sm font-bold text-accent-purple hover:text-purple-700 flex items-center gap-1 transition-colors">
              View all <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          
          <div className="flex gap-4 overflow-x-auto pb-4 pt-2 -mx-2 px-2 [&::-webkit-scrollbar]:hidden snap-x">
            {RECENT.map((item) => (
              <div key={item.id} className="flex-shrink-0 w-64 snap-start overflow-hidden group cursor-pointer bg-white/50 rounded-2xl border border-white/60 shadow-sm hover:shadow-md transition-all hover:-translate-y-1" onClick={() => navigate('/browse')}>
                <div className="h-40 overflow-hidden relative m-2 rounded-xl">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-md px-2 py-1 rounded-md text-[10px] font-extrabold text-gray-800 shadow-sm">
                    {item.cat}
                  </div>
                </div>
                <div className="px-4 pb-4 pt-1">
                  <h4 className="text-gray-900 font-bold line-clamp-1 mb-1">{item.title}</h4>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-extrabold text-accent-purple">${item.price}</span>
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-gray-200">
                    <img src={item.avatar} alt={item.seller} className="w-6 h-6 rounded-full shadow-sm" />
                    <span className="text-[11px] font-bold text-gray-600">{item.seller}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* By Category */}
        <div className="lg:col-span-4 glass-card p-6 animate-up">
          <h3 className="text-xl text-gray-900 font-extrabold mb-6">Explore Categories</h3>
          <div className="space-y-3">
            {CATEGORIES.map((cat, i) => (
              <div 
                key={i} 
                className="flex items-center justify-between p-3 rounded-2xl bg-white/40 border border-white/60 shadow-sm hover:bg-white/80 hover:shadow-md transition-all cursor-pointer group/cat hover:-translate-y-0.5"
                onClick={() => navigate('/browse')}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl ${cat.bg} flex items-center justify-center transition-colors shadow-inner`}>
                    <cat.icon className={`w-6 h-6 ${cat.color}`} />
                  </div>
                  <div>
                    <div className="text-sm text-gray-900 font-bold mb-0.5">{cat.name}</div>
                    <div className="text-[11px] font-medium text-gray-500">{cat.sub}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-extrabold text-gray-400 group-hover/cat:text-accent-purple">{cat.count}</span>
                  <ChevronRight className="w-5 h-5 text-gray-300 group-hover/cat:text-accent-purple transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
