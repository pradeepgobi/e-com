import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowLeftRight, Search, SlidersHorizontal, ShieldCheck, MessageSquare, Check, X } from "lucide-react";

export default function Trading() {
  const navigate = useNavigate();
  const pageRef = useRef<HTMLDivElement>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (pageRef.current) {
      gsap.fromTo(
        pageRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: "power2.out" }
      );
    }
  }, []);

  const handleProposeSwap = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowModal(true);
  };

  return (
    <div className="pt-28 pb-20 px-4 max-w-7xl mx-auto min-h-screen relative" ref={pageRef}>
      
      {/* Header */}
      <div className="mb-10 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2 flex items-center justify-center md:justify-start gap-3">
            <ArrowLeftRight className="w-8 h-8 text-accent-teal" /> Trade & Swap
          </h1>
          <p className="text-gray-600 font-medium">Exchange items with peers directly. Zero fees involved.</p>
        </div>
        <button className="vibrant-button px-6 py-3 rounded-xl font-bold shadow-lg" onClick={handleProposeSwap}>
          Post a Trade Request
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Left Column (Main Feed) */}
        <div className="flex-1 space-y-6">
          
          <div className="flex gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input type="text" placeholder="Search for specific items..." className="glass-input w-full pl-10 pr-4 py-3 rounded-xl text-gray-900 font-medium text-[14px]" />
            </div>
            <button className="glass-card px-4 bg-white/70 hover:bg-white text-gray-700 rounded-xl flex items-center justify-center shadow-sm">
              <SlidersHorizontal className="w-5 h-5" />
            </button>
          </div>

          {/* Trade Card 1 */}
          <div className="glass-card p-5 bg-white/60 hover:bg-white/80 transition-colors border-white/80">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-3 items-center">
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&q=80" className="w-10 h-10 rounded-full object-cover border border-white shadow-sm" />
                <div>
                  <h4 onClick={() => navigate('/profile')} className="font-bold text-gray-900 text-[14px] cursor-pointer hover:text-accent-purple">Sam Osei</h4>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-accent-teal">
                    <ShieldCheck className="w-3 h-3" /> Verified Student
                  </div>
                </div>
              </div>
              <span className="text-[12px] text-gray-500 font-bold">2h ago</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-accent-teal text-white flex items-center justify-center shadow-md hidden md:flex border-2 border-white">
                <ArrowLeftRight className="w-4 h-4" />
              </div>
              
              <div className="bg-white/50 rounded-xl p-4 border border-white shadow-sm">
                <span className="text-[11px] font-extrabold text-gray-500 uppercase tracking-widest mb-2 block">Offering</span>
                <div className="flex gap-3">
                  <img src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&q=80" className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h5 className="font-bold text-gray-900 text-[14px]">Sony WH-1000XM4</h5>
                    <p className="text-[12px] text-gray-500 line-clamp-1 mt-1">Excellent condition, with case.</p>
                    <p className="text-[12px] font-bold text-accent-purple mt-1">Value: ~₹15,000</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-teal-50/50 rounded-xl p-4 border border-teal-100 shadow-sm">
                <span className="text-[11px] font-extrabold text-teal-600 uppercase tracking-widest mb-2 block">Looking For</span>
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-lg bg-teal-100 flex items-center justify-center text-teal-500 shrink-0 border border-teal-200">
                    ?
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 text-[14px]">Apple AirPods Pro 2</h5>
                    <p className="text-[12px] text-gray-500 line-clamp-1 mt-1">Must be in good condition.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <button onClick={handleProposeSwap} className="flex-1 bg-gray-900 text-white font-bold py-2.5 rounded-xl text-[14px] hover:bg-gray-800 transition-colors shadow-sm">
                Propose Swap
              </button>
              <button className="px-4 bg-white text-gray-700 rounded-xl font-bold border border-gray-200 hover:text-accent-purple transition-colors shadow-sm">
                <MessageSquare className="w-5 h-5" />
              </button>
            </div>
          </div>
          
        </div>

        {/* Right Column (Sidebar) */}
        <div className="w-full lg:w-[350px] space-y-6">
          <div className="glass-card p-6 bg-white/70 border-white/80">
            <h3 className="font-bold text-gray-900 mb-4 border-b border-gray-200 pb-3 text-[15px]">Active Negotiations</h3>
            <div className="text-center py-6">
              <p className="text-gray-500 text-[13px] font-medium mb-4">You have no active trade negotiations right now.</p>
            </div>
          </div>
          
          <div className="glass-card p-6 bg-gradient-to-br from-accent-purple/10 to-accent-teal/10 border-white/80">
            <h3 className="font-extrabold text-gray-900 mb-2">How Trading Works</h3>
            <ul className="space-y-3 text-[13px] text-gray-700 font-medium">
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1.5 shrink-0"/> List an item you have and specify what you want.</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1.5 shrink-0"/> Propose a swap on someone else's post.</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1.5 shrink-0"/> Chat to finalize details.</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent-purple mt-1.5 shrink-0"/> Meet on campus safely to exchange!</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Trade Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="glass-card bg-white w-full max-w-lg p-6 relative shadow-2xl scale-in-center">
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 bg-gray-100 rounded-full p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-extrabold text-gray-900 mb-1">Propose a Trade</h2>
            <p className="text-gray-500 text-[13px] font-medium mb-6">Select an item from your inventory to offer.</p>
            
            <div className="space-y-3 mb-6 max-h-[300px] overflow-y-auto pr-2">
              <div className="p-3 border-2 border-accent-purple bg-purple-50 rounded-xl cursor-pointer flex items-center justify-between">
                <div className="flex gap-3">
                  <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100&q=80" className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-bold text-[14px] text-gray-900">Air Jordan 1 Retro</h4>
                    <p className="text-[12px] text-accent-purple font-bold">Value: ₹18,500</p>
                  </div>
                </div>
                <Check className="text-accent-purple w-5 h-5" />
              </div>
              
              <div className="p-3 border border-gray-200 hover:border-accent-purple/50 bg-white rounded-xl cursor-pointer flex items-center justify-between transition-colors">
                <div className="flex gap-3">
                  <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=100&q=80" className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h4 className="font-bold text-[14px] text-gray-900">Organic Chemistry Book</h4>
                    <p className="text-[12px] text-gray-500 font-bold">Value: ₹850</p>
                  </div>
                </div>
              </div>
            </div>

            <button onClick={() => {alert("Trade Offer Sent!"); setShowModal(false);}} className="vibrant-button w-full py-3.5 rounded-xl font-bold text-[14px] shadow-lg">
              Send Trade Offer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
