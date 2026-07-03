import { Github, Twitter, Instagram, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 w-full relative z-10 glass-card !rounded-none border-t border-white/60 bg-white/40 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand */}
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <svg viewBox="0 0 100 150" className="w-8 h-8 drop-shadow-md">
              <g className="origin-bottom">
                <path d="M 35 45 C 25 35, 25 20, 35 10 C 40 20, 50 25, 45 40 C 40 45, 35 45, 35 45 Z" fill="#fbbf24" />
                <path d="M 50 35 C 45 25, 45 15, 55 5 C 60 15, 65 20, 60 30 C 55 35, 50 35, 50 35 Z" fill="#f59e0b" />
              </g>
              <path d="M 25 55 L 40 55 L 35 140 L 20 140 Z" fill="#06b6d4" />
              <path d="M 42 100 C 60 100, 80 80, 85 60 C 70 70, 50 90, 42 100 Z" fill="#06b6d4" />
              <path d="M 40 105 C 60 105, 80 120, 85 140 C 70 140, 50 120, 35 140 Z" fill="#06b6d4" />
            </svg>
            <span className="font-extrabold text-xl tracking-tight text-gray-900">CampusTrade</span>
          </div>
          <p className="text-gray-600 font-medium text-sm max-w-sm mb-6">
            The exclusive marketplace for college students. Trade, buy, and sell safely within your university campus.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-accent-purple hover:bg-white shadow-sm transition-all"><Twitter className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-accent-pink hover:bg-white shadow-sm transition-all"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-gray-500 hover:text-accent-teal hover:bg-white shadow-sm transition-all"><Github className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Links */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4">Platform</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-600">
            <li><a href="#" className="hover:text-accent-purple transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">How it Works</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">Pricing & Fees</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">Student Guidelines</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-gray-900 mb-4">Support</h4>
          <ul className="space-y-3 text-sm font-medium text-gray-600">
            <li><a href="#" className="hover:text-accent-purple transition-colors">Help Center</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">Trust & Safety</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">Terms of Service</a></li>
            <li><a href="#" className="hover:text-accent-purple transition-colors">Privacy Policy</a></li>
            <li className="flex items-center gap-2 pt-2"><Mail className="w-4 h-4" /> support@campustrade.edu</li>
          </ul>
        </div>

      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-gray-200/50 text-center text-xs font-bold text-gray-500">
        &copy; {new Date().getFullYear()} CampusTrade. Built for students, by students.
      </div>
    </footer>
  );
}
