import { NavLink } from "react-router-dom";
import { Home, LayoutGrid, Plus, ArrowLeftRight, ShoppingCart, Heart, User } from "lucide-react";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGlobalContext } from "../context/GlobalContext";

const NAV_ITEMS = [
  { path: "/dashboard", label: "Dashboard", icon: Home },
  { path: "/browse", label: "Browse", icon: LayoutGrid },
  { path: "/trading", label: "Trading", icon: ArrowLeftRight },
  { path: "/post", label: "Post", icon: Plus },
];

export function Nav() {
  const navRef = useRef<HTMLDivElement>(null);
  const { cart } = useGlobalContext();

  useEffect(() => {
    gsap.fromTo(
      navRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <nav ref={navRef} className="fixed top-4 left-0 w-full z-50 px-4 flex items-center justify-between max-w-7xl mx-auto right-0">
      
      {/* Brand / Logo */}
      <NavLink to="/dashboard" className="flex items-center gap-2 group hidden md:flex">
        <div className="w-10 h-10 rounded-full bg-white/70 shadow-sm border border-white flex items-center justify-center group-hover:scale-105 transition-transform">
          <svg viewBox="0 0 100 150" className="w-6 h-6">
            <g className="origin-bottom">
              <path d="M 35 45 C 25 35, 25 20, 35 10 C 40 20, 50 25, 45 40 C 40 45, 35 45, 35 45 Z" fill="#fbbf24" />
              <path d="M 50 35 C 45 25, 45 15, 55 5 C 60 15, 65 20, 60 30 C 55 35, 50 35, 50 35 Z" fill="#f59e0b" />
            </g>
            <path d="M 25 55 L 40 55 L 35 140 L 20 140 Z" fill="#06b6d4" />
            <path d="M 42 100 C 60 100, 80 80, 85 60 C 70 70, 50 90, 42 100 Z" fill="#06b6d4" />
            <path d="M 40 105 C 60 105, 80 120, 85 140 C 70 140, 50 120, 35 140 Z" fill="#06b6d4" />
          </svg>
        </div>
        <span className="font-extrabold text-xl tracking-tight text-gray-900 group-hover:text-accent-purple transition-colors">CampusTrade</span>
      </NavLink>

      {/* Main Links */}
      <div className="glass-card !rounded-full px-2 py-2 flex items-center gap-1 bg-white/70 shadow-lg border-white/80 mx-auto md:mx-0">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-2.5 rounded-full text-[13px] font-bold transition-all duration-300 ${
                isActive
                  ? "bg-white text-accent-purple shadow-[0_4px_15px_rgba(139,92,246,0.15)]"
                  : "text-gray-500 hover:text-gray-900 hover:bg-white/50"
              }`
            }
          >
            <item.icon className="w-4 h-4" />
            <span className="hidden lg:inline">{item.label}</span>
          </NavLink>
        ))}
      </div>

      {/* Action Icons (Wishlist, Profile, Cart) */}
      <div className="flex items-center gap-2 hidden sm:flex">
        <NavLink 
          to="/wishlist"
          title="Wishlist"
          className={({ isActive }) => 
            `flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 ${
              isActive ? "bg-white text-red-500 shadow-md" : "bg-white/60 text-gray-600 hover:bg-white hover:text-red-500"
            }`
          }
        >
          <Heart className="w-5 h-5" />
        </NavLink>
        
        <NavLink 
          to="/profile"
          title="Profile"
          className={({ isActive }) => 
            `flex items-center justify-center w-11 h-11 rounded-full transition-all duration-300 ${
              isActive ? "bg-white text-accent-teal shadow-md" : "bg-white/60 text-gray-600 hover:bg-white hover:text-accent-teal"
            }`
          }
        >
          <User className="w-5 h-5" />
        </NavLink>

        <NavLink 
          to="/cart"
          title="Cart"
          className={({ isActive }) => 
            `relative flex items-center justify-center w-11 h-11 rounded-full shadow-lg transition-all duration-300 ${
              isActive ? "bg-accent-purple text-white" : "bg-white/80 backdrop-blur-md text-gray-700 hover:bg-white hover:text-accent-purple"
            }`
          }
        >
          <ShoppingCart className="w-5 h-5" />
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 flex items-center justify-center w-5 h-5 rounded-full bg-accent-peach text-white text-[10px] font-bold shadow-sm animate-bounce">
              {cart.length}
            </span>
          )}
        </NavLink>
      </div>
    </nav>
  );
}
