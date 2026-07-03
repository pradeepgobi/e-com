import { useNavigate } from "react-router-dom";
import { SearchX } from "lucide-react";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
      <div className="glass-card p-12 bg-white/70 max-w-lg shadow-2xl animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 mx-auto bg-gray-100 rounded-full flex items-center justify-center mb-6 shadow-inner">
          <SearchX className="w-12 h-12 text-gray-400" />
        </div>
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">404</h1>
        <h2 className="text-xl font-bold text-gray-700 mb-4">Page Not Found</h2>
        <p className="text-gray-500 font-medium mb-8">
          The page you are looking for doesn't exist, has been moved, or is temporarily unavailable.
        </p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="vibrant-button px-8 py-3.5 rounded-full font-bold shadow-lg w-full"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
