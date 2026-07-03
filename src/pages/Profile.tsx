import { useNavigate } from "react-router-dom";
import { User, Package, Settings, LogOut, ArrowRight, MapPin, ShieldCheck, CreditCard } from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="pt-28 pb-20 px-4 max-w-6xl mx-auto min-h-screen">
      
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar */}
        <div className="w-full md:w-72 flex flex-col gap-4">
          <div className="glass-card p-6 bg-white/70 border-white/80 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-accent-purple text-white flex items-center justify-center text-3xl font-extrabold shadow-lg mb-4">
              AT
            </div>
            <h2 className="text-xl font-extrabold text-gray-900">Alex Torres</h2>
            <p className="text-gray-500 text-[13px] font-medium mb-4">alex.torres@vit.student.ac.in</p>
            <div className="inline-flex items-center gap-1.5 bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-xs font-bold">
              <ShieldCheck className="w-3.5 h-3.5" /> Verified Student
            </div>
          </div>

          <div className="glass-card bg-white/70 border-white/80 overflow-hidden">
            <nav className="flex flex-col">
              <button className="flex items-center gap-3 px-6 py-4 text-[14px] font-bold text-accent-purple bg-white/50 border-l-4 border-accent-purple">
                <User className="w-4 h-4" /> Profile Info
              </button>
              <button onClick={() => navigate('/my-listings')} className="flex items-center gap-3 px-6 py-4 text-[14px] font-bold text-gray-600 hover:bg-white/40 hover:text-gray-900 transition-colors">
                <Package className="w-4 h-4" /> My Listings
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-[14px] font-bold text-gray-600 hover:bg-white/40 hover:text-gray-900 transition-colors">
                <CreditCard className="w-4 h-4" /> Payment Methods
              </button>
              <button className="flex items-center gap-3 px-6 py-4 text-[14px] font-bold text-gray-600 hover:bg-white/40 hover:text-gray-900 transition-colors border-b border-gray-100">
                <Settings className="w-4 h-4" /> Settings
              </button>
              <button onClick={() => navigate('/login')} className="flex items-center gap-3 px-6 py-4 text-[14px] font-bold text-red-500 hover:bg-red-50 transition-colors">
                <LogOut className="w-4 h-4" /> Logout
              </button>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          
          <h1 className="text-2xl font-extrabold text-gray-900">Account Overview</h1>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-6 bg-white/60 border-white/80">
              <h3 className="font-bold text-gray-900 mb-1">Total Earned</h3>
              <p className="text-3xl font-black text-accent-purple">₹4,250</p>
            </div>
            <div className="glass-card p-6 bg-white/60 border-white/80">
              <h3 className="font-bold text-gray-900 mb-1">Active Listings</h3>
              <p className="text-3xl font-black text-accent-teal">3</p>
            </div>
          </div>

          <h2 className="text-xl font-extrabold text-gray-900 pt-6">Recent Orders</h2>
          
          <div className="space-y-4">
            {/* Mock Order 1 */}
            <div className="glass-card p-5 bg-white/60 border-white/80 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&q=80" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900 text-[15px]">Air Jordan 1 Retro</h4>
                  <span className="font-bold text-gray-900">₹18,500</span>
                </div>
                <p className="text-[12px] text-gray-500 font-medium mb-2">Order #VIT-88231 • Placed on Oct 12, 2023</p>
                <div className="inline-flex px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold uppercase">
                  Delivered
                </div>
              </div>
              <button onClick={() => navigate('/tracking')} className="sm:ml-auto w-full sm:w-auto mt-2 sm:mt-0 px-4 py-2 bg-white rounded-lg text-[13px] font-bold text-gray-700 hover:text-accent-purple shadow-sm transition-colors flex items-center justify-center gap-1 border border-gray-200">
                View Tracking <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
            
            {/* Mock Order 2 */}
            <div className="glass-card p-5 bg-white/60 border-white/80 flex flex-col sm:flex-row sm:items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden shrink-0">
                <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765?w=200&q=80" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="font-bold text-gray-900 text-[15px]">Organic Chemistry 5th Ed</h4>
                  <span className="font-bold text-gray-900">₹850</span>
                </div>
                <p className="text-[12px] text-gray-500 font-medium mb-2">Order #VIT-71992 • Placed on Sep 28, 2023</p>
                <div className="inline-flex px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-extrabold uppercase">
                  Delivered
                </div>
              </div>
              <button className="sm:ml-auto w-full sm:w-auto mt-2 sm:mt-0 px-4 py-2 bg-white rounded-lg text-[13px] font-bold text-gray-700 hover:text-accent-purple shadow-sm transition-colors flex items-center justify-center gap-1 border border-gray-200">
                View Details
              </button>
            </div>

          </div>

          <h2 className="text-xl font-extrabold text-gray-900 pt-6">Saved Addresses</h2>
          <div className="glass-card p-6 bg-white/60 border-white/80">
            <div className="flex items-start gap-4">
              <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
              <div>
                <h4 className="font-bold text-gray-900 text-[14px] mb-1">Alex Torres (21BCE1042)</h4>
                <p className="text-[13px] text-gray-600 font-medium">Men's Hostel Block B, Room 412</p>
                <p className="text-[13px] text-gray-600 font-medium mb-2">VIT Vellore Campus, 632014</p>
                <p className="text-[13px] text-gray-900 font-bold">+91 98765 43210</p>
              </div>
              <button className="ml-auto text-accent-purple text-sm font-bold hover:underline">Edit</button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
