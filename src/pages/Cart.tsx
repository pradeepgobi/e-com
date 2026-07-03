import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Trash2, ArrowRight, ShoppingBag, ArrowLeft } from "lucide-react";
import { useGlobalContext } from "../context/GlobalContext";

export default function Cart() {
  const navigate = useNavigate();
  const { cart, removeFromCart } = useGlobalContext();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (listRef.current && cart.length > 0) {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [cart.length]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-12 px-4 max-w-5xl mx-auto text-center min-h-[60vh] flex flex-col items-center justify-center">
        <div className="w-24 h-24 bg-white/60 rounded-full flex items-center justify-center mb-6 shadow-sm">
          <ShoppingBag className="w-12 h-12 text-gray-300" />
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Your cart is empty</h1>
        <p className="text-gray-500 font-medium mb-8 max-w-sm">
          Looks like you haven't added anything to your cart yet. Let's find something great!
        </p>
        <button 
          onClick={() => navigate('/browse')}
          className="vibrant-button px-8 py-3.5 rounded-full font-bold shadow-lg hover:shadow-xl transition-all"
        >
          Start Browsing
        </button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-12 px-4 max-w-5xl mx-auto min-h-screen">
      
      <button 
        onClick={() => navigate('/browse')}
        className="flex items-center gap-2 text-gray-500 hover:text-accent-purple font-bold text-[13px] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Continue Shopping
      </button>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Cart Items */}
        <div className="flex-1">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Shopping Cart</h1>
          
          <div ref={listRef} className="space-y-4">
            {cart.map(item => (
              <div key={item.id} className="glass-card p-4 flex gap-4 items-center bg-white/60 hover:bg-white/80 transition-colors">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-24 h-24 rounded-xl object-cover shadow-sm cursor-pointer" 
                  onClick={() => navigate(`/product/${item.id}`)}
                />
                <div className="flex-1">
                  <h3 
                    className="font-bold text-gray-900 text-[15px] leading-tight mb-1 cursor-pointer hover:text-accent-purple"
                    onClick={() => navigate(`/product/${item.id}`)}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-gray-500 font-medium mb-2">Sold by {item.seller}</p>
                  <span className="text-xl font-extrabold text-accent-purple">₹{item.price}</span>
                </div>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  title="Remove from Cart"
                  className="p-3 text-gray-400 hover:text-red-500 transition-colors bg-white/50 rounded-full shadow-sm hover:bg-white focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="w-full md:w-[350px]">
          <div className="glass-card p-6 sticky top-28 bg-white/80">
            <h2 className="text-xl font-bold text-gray-900 mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
            
            <div className="space-y-3 text-[14px] font-medium text-gray-600 mb-6 border-b border-gray-200 pb-6">
              <div className="flex justify-between">
                <span>Items ({cart.length})</span>
                <span className="text-gray-900 font-bold">₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Fee</span>
                <span className="text-accent-teal font-bold">Free</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-6">
              <span className="text-gray-900 font-bold">Total</span>
              <span className="text-3xl font-black text-accent-purple">₹{total}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="vibrant-button w-full py-4 rounded-xl font-bold text-[15px] flex items-center justify-center gap-2 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-purple"
            >
              Proceed to Checkout <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
