import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Plus, Edit2, Trash2, Eye } from "lucide-react";
import { useGlobalContext, Condition } from "../context/GlobalContext";

const CONDITION_STYLES: Record<Condition, string> = {
  "New": "bg-emerald-100 text-emerald-700",
  "Like New": "bg-blue-100 text-blue-700",
  "Good": "bg-teal-100 text-teal-700",
  "Fair": "bg-amber-100 text-amber-700",
};

export default function MyListings() {
  const navigate = useNavigate();
  const { listings, removeListing } = useGlobalContext();
  const listRef = useRef<HTMLDivElement>(null);

  // MOCK: Assuming the current user is "Alex Torres" for demonstration
  const myListings = listings.filter(item => item.seller === "Alex Torres");

  useEffect(() => {
    if (listRef.current && myListings.length > 0) {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "power2.out", clearProps: "all" }
      );
    }
  }, [myListings.length]);

  return (
    <div className="pt-28 pb-20 px-4 max-w-6xl mx-auto min-h-screen">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900">My Listings</h1>
          <p className="text-gray-500 font-medium text-sm mt-1">Manage all the items you are currently selling.</p>
        </div>
        <button 
          onClick={() => navigate('/post')}
          className="vibrant-button px-6 py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg"
        >
          <Plus className="w-5 h-5" /> Create New Listing
        </button>
      </div>

      {myListings.length === 0 ? (
        <div className="text-center py-20 glass-card bg-white/40">
          <div className="w-16 h-16 bg-white/60 rounded-full mx-auto flex items-center justify-center mb-4 shadow-sm">
            <Plus className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">You haven't posted anything yet</h3>
          <p className="text-gray-500 font-medium max-w-sm mx-auto mb-6">
            Turn your unused textbooks, gadgets, and furniture into cash.
          </p>
          <button onClick={() => navigate('/post')} className="text-accent-purple font-bold hover:underline">Post your first item</button>
        </div>
      ) : (
        <div className="glass-card bg-white/60 overflow-hidden border-white/80">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-white/40 border-b border-white/60">
                  <th className="py-4 px-6 font-bold text-xs text-gray-500 uppercase tracking-wider">Item</th>
                  <th className="py-4 px-6 font-bold text-xs text-gray-500 uppercase tracking-wider">Price</th>
                  <th className="py-4 px-6 font-bold text-xs text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="py-4 px-6 font-bold text-xs text-gray-500 uppercase tracking-wider">Date Posted</th>
                  <th className="py-4 px-6 font-bold text-xs text-gray-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody ref={listRef} className="divide-y divide-white/60">
                {myListings.map((item) => (
                  <tr key={item.id} className="hover:bg-white/30 transition-colors">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <img src={item.image} className="w-12 h-12 rounded-lg object-cover shadow-sm" />
                        <div>
                          <p className="font-bold text-[14px] text-gray-900 line-clamp-1">{item.title}</p>
                          <span className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-bold ${CONDITION_STYLES[item.condition]}`}>
                            {item.condition}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-900">₹{item.price}</td>
                    <td className="py-4 px-6">
                      <span className="bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full text-[11px] font-bold">Active</span>
                    </td>
                    <td className="py-4 px-6 text-[13px] text-gray-500 font-medium">{item.timePosted}</td>
                    <td className="py-4 px-6">
                      <div className="flex items-center justify-end gap-2">
                        <button onClick={() => navigate(`/product/${item.id}`)} className="p-2 text-gray-400 hover:text-accent-teal hover:bg-white rounded-lg transition-all" title="View">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-accent-purple hover:bg-white rounded-lg transition-all" title="Edit">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button onClick={() => removeListing(item.id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-white rounded-lg transition-all" title="Delete">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
}
