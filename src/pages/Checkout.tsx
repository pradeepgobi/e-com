import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { MapPin, Phone, ShieldCheck, CheckCircle2, ArrowLeft } from "lucide-react";
import { useGlobalContext } from "../context/GlobalContext";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, clearCart } = useGlobalContext();
  const containerRef = useRef<HTMLDivElement>(null);
  
  const [addressSaved, setAddressSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: "", phone: "", regno: "", location: "", city: "", pincode: ""
  });

  useEffect(() => {
    if (containerRef.current) {
      gsap.fromTo(
        containerRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    setAddressSaved(true);
  };

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/tracking');
  };

  if (cart.length === 0) {
    return (
      <div className="pt-32 pb-12 px-4 max-w-5xl mx-auto text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-3">No Items to Checkout</h1>
        <p className="text-gray-500 font-medium mb-8">Add some items to your cart before proceeding to checkout.</p>
        <button onClick={() => navigate('/browse')} className="vibrant-button px-8 py-3.5 rounded-full font-bold">Back to Browse</button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-12 px-4 max-w-5xl mx-auto min-h-screen">
      
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-gray-500 hover:text-accent-purple font-bold text-[13px] mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Cart
      </button>

      <div ref={containerRef} className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column: Address & Details */}
        <div className="flex-1 space-y-6">
          
          {/* Step 1: Address */}
          <div className="glass-card p-6 bg-white/70">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-accent-purple text-white font-bold flex items-center justify-center shadow-sm">1</div>
              <h2 className="text-xl font-extrabold text-gray-900">Delivery Address</h2>
            </div>

            {!addressSaved ? (
              <form onSubmit={handleSaveAddress} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative group">
                    <input type="text" id="name" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                    <label htmlFor="name" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Full Name</label>
                  </div>
                  <div className="relative group">
                    <input type="tel" id="phone" required value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                    <label htmlFor="phone" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Phone Number</label>
                  </div>
                </div>

                <div className="relative group">
                  <input type="text" id="regno" required value={formData.regno} onChange={e => setFormData({...formData, regno: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                  <label htmlFor="regno" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">College Registration Number (Required)</label>
                </div>

                <div className="relative group">
                  <input type="text" id="location" required value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                  <label htmlFor="location" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Hostel Block / Department / Room No.</label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative group">
                    <input type="text" id="city" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                    <label htmlFor="city" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">City / Campus</label>
                  </div>
                  <div className="relative group">
                    <input type="text" id="pincode" required value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value})} className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                    <label htmlFor="pincode" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Pincode</label>
                  </div>
                </div>

                <button type="submit" className="bg-gray-900 text-white font-bold px-8 py-3.5 rounded-xl mt-2 hover:bg-gray-800 transition-colors shadow-md w-full sm:w-auto">
                  Save and Deliver Here
                </button>
              </form>
            ) : (
              <div className="bg-white/50 border border-gray-200 rounded-xl p-5 relative">
                <CheckCircle2 className="absolute top-5 right-5 text-accent-teal w-6 h-6" />
                <h3 className="font-bold text-gray-900 text-[15px] mb-1">{formData.name} <span className="text-[12px] text-gray-500 font-medium ml-2">({formData.regno})</span></h3>
                <p className="text-gray-600 font-medium text-[13px] mb-1">{formData.location}</p>
                <p className="text-gray-600 font-medium text-[13px] mb-3">{formData.city}, {formData.pincode}</p>
                <p className="text-gray-900 font-bold text-[13px] flex items-center gap-2"><Phone className="w-4 h-4"/> {formData.phone}</p>
                
                <button onClick={() => setAddressSaved(false)} className="text-accent-purple text-[13px] font-bold mt-4 hover:underline">
                  Edit Address
                </button>
              </div>
            )}
          </div>

          {/* Step 2: Payment (Mock) */}
          <div className={`glass-card p-6 transition-all duration-300 ${!addressSaved ? 'opacity-50 pointer-events-none' : 'bg-white/70'}`}>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 font-bold flex items-center justify-center shadow-sm">2</div>
              <h2 className="text-xl font-extrabold text-gray-900">Payment Method</h2>
            </div>
            <div className="bg-white/50 border border-gray-200 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-accent-purple transition-colors">
              <div className="flex items-center gap-3">
                <input type="radio" checked readOnly className="text-accent-purple focus:ring-accent-purple w-4 h-4" />
                <span className="font-bold text-gray-900 text-[14px]">Cash / UPI on Delivery</span>
              </div>
              <ShieldCheck className="text-accent-teal w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Right Column: Summary */}
        <div className="w-full md:w-[350px]">
          <div className="glass-card p-6 sticky top-28 bg-white/90 backdrop-blur-2xl border-white shadow-xl">
            <h2 className="text-lg font-bold text-gray-900 mb-4 pb-3 border-b border-gray-200">Order Summary</h2>
            
            {/* Items */}
            <div className="space-y-4 mb-6 max-h-[300px] overflow-y-auto pr-2">
              {cart.map(item => (
                <div key={item.id} className="flex gap-3 items-center">
                  <img src={item.image} className="w-12 h-12 rounded-lg object-cover shadow-sm border border-gray-100" />
                  <div className="flex-1">
                    <h4 className="text-[13px] font-bold text-gray-900 line-clamp-1">{item.title}</h4>
                    <p className="text-[11px] text-gray-500">Qty: 1</p>
                  </div>
                  <span className="font-bold text-gray-900 text-[14px]">₹{item.price}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-[13px] font-medium text-gray-600 border-t border-gray-200 pt-4 mb-6">
              <div className="flex justify-between">
                <span>Items Total</span>
                <span className="font-bold text-gray-900">₹{total}</span>
              </div>
              <div className="flex justify-between">
                <span>Delivery Fee</span>
                <span className="font-bold text-accent-teal">Free</span>
              </div>
            </div>

            <div className="flex justify-between items-end mb-6">
              <span className="text-gray-900 font-bold">Total Amount</span>
              <span className="text-3xl font-black text-accent-purple">₹{total}</span>
            </div>

            <button 
              disabled={!addressSaved}
              onClick={handlePlaceOrder}
              className={`w-full py-4 rounded-xl font-bold text-[15px] shadow-lg transition-all ${
                addressSaved 
                  ? "vibrant-button hover:shadow-xl hover:-translate-y-0.5" 
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Place Order
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
