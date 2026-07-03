import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ImagePlus, Tag, Book, Package, Info, UploadCloud, X, CheckCircle2 } from "lucide-react";

export default function PostListing() {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (formRef.current) {
      gsap.fromTo(
        formRef.current.children,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, []);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const removeImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      
      // Navigate to my-listings after showing success briefly
      setTimeout(() => {
        navigate('/my-listings');
      }, 2000);
    }, 1500);
  };

  if (showSuccess) {
    return (
      <div className="pt-32 pb-20 px-4 flex justify-center items-center min-h-[70vh]">
        <div className="glass-card p-10 text-center max-w-sm animate-pulse-fast bg-white/80 border-teal-200">
          <div className="w-20 h-20 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
            <CheckCircle2 className="w-10 h-10 text-teal-500" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Listing Posted!</h2>
          <p className="text-gray-500 font-medium text-[14px]">Your item is now live on the marketplace.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-4 max-w-3xl mx-auto">
      
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Post a Listing</h1>
        <p className="text-gray-600 font-medium">Sell your unused items to other students safely.</p>
      </div>

      <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
        
        {/* Photo Upload */}
        <div className="glass-card p-6 bg-white/70">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <ImagePlus className="w-5 h-5 text-accent-purple" /> Photos
          </h2>
          
          {!imagePreview ? (
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:bg-white/50 transition-colors relative">
              <input 
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
                required
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" 
              />
              <UploadCloud className="w-10 h-10 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-900 font-bold text-sm mb-1">Click to upload or drag and drop</p>
              <p className="text-gray-500 text-xs font-medium">SVG, PNG, JPG or GIF (max. 5MB)</p>
            </div>
          ) : (
            <div className="relative w-full h-64 rounded-xl overflow-hidden group">
              <img src={imagePreview} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <button type="button" onClick={removeImage} className="bg-red-500 text-white p-3 rounded-full hover:bg-red-600 shadow-lg">
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Basic Info */}
        <div className="glass-card p-6 bg-white/70">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-accent-purple" /> Item Details
          </h2>
          
          <div className="space-y-5">
            <div className="relative group">
              <input type="text" id="title" required className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
              <label htmlFor="title" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Listing Title</label>
            </div>

            <div className="relative group">
              <textarea id="desc" rows={4} required className="glass-input w-full rounded-xl px-4 pt-6 pb-2 text-gray-900 peer font-medium resize-none" placeholder=" " />
              <label htmlFor="desc" className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Description (Condition, features, reason for selling)</label>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-500 font-bold peer-focus:text-accent-purple">₹</span>
                </div>
                <input type="number" id="price" required className="glass-input w-full rounded-xl pl-8 pr-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                <label htmlFor="price" className="absolute left-8 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Selling Price</label>
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-gray-500 font-bold peer-focus:text-accent-purple">₹</span>
                </div>
                <input type="number" id="origPrice" className="glass-input w-full rounded-xl pl-8 pr-4 pt-6 pb-2 text-gray-900 peer font-medium" placeholder=" " />
                <label htmlFor="origPrice" className="absolute left-8 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple">Original Price (Optional)</label>
              </div>
            </div>
          </div>
        </div>

        {/* Categories & Tags */}
        <div className="glass-card p-6 bg-white/70">
          <h2 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Tag className="w-5 h-5 text-accent-purple" /> Categorization
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-[12px] font-bold text-gray-600 mb-2">Category</label>
              <div className="relative">
                <select className="glass-input w-full rounded-xl px-4 py-3.5 text-gray-900 font-medium appearance-none">
                  <option>Books & Notes</option>
                  <option>Electronics</option>
                  <option>Furniture & Room</option>
                  <option>Clothing</option>
                  <option>Sports & Fitness</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <Book className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[12px] font-bold text-gray-600 mb-2">Item Condition</label>
              <div className="relative">
                <select className="glass-input w-full rounded-xl px-4 py-3.5 text-gray-900 font-medium appearance-none">
                  <option>New (Sealed)</option>
                  <option>Like New (Barely used)</option>
                  <option>Good (Normal wear)</option>
                  <option>Fair (Significant wear)</option>
                </select>
                <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                  <Package className="w-4 h-4 text-gray-400" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <button 
          type="submit" 
          disabled={isSubmitting}
          className={`vibrant-button w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${isSubmitting ? 'opacity-70 cursor-wait' : 'hover:shadow-xl hover:-translate-y-0.5'}`}
        >
          {isSubmitting ? 'Posting Item...' : 'Post Listing'}
        </button>
      </form>
    </div>
  );
}
