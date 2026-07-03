import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck, Zap, Repeat } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PRODUCTS = [
  {
    id: 1,
    title: "Air Jordan 1 Retro",
    price: "₹18,500",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80",
    className: "absolute top-[10%] left-[5%] w-40 md:w-64 rotate-[-6deg]",
  },
  {
    id: 2,
    title: "Apple Watch Series 8",
    price: "₹26,000",
    image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=600&q=80",
    className: "absolute top-[20%] right-[10%] w-36 md:w-56 rotate-[4deg]",
  },
  {
    id: 3,
    title: "Sony A7 III",
    price: "₹1,45,000",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&q=80",
    className: "absolute bottom-[15%] left-[15%] w-40 md:w-60 rotate-[3deg] hidden sm:block",
  },
  {
    id: 4,
    title: "Beats Studio Pro",
    price: "₹24,900",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80",
    className: "absolute bottom-[25%] right-[5%] w-44 md:w-64 rotate-[-5deg] hidden sm:block",
  },
];

const FEATURES = [
  {
    title: "Exclusive to Students",
    desc: "Only verified university emails can join. Trade safely with real people from your own campus.",
    icon: ShieldCheck,
    color: "text-accent-teal"
  },
  {
    title: "Zero Commission",
    desc: "We don't take a cut. Keep 100% of what you earn or swap items directly with no money involved.",
    icon: Zap,
    color: "text-accent-purple"
  },
  {
    title: "Barter & Trade",
    desc: "Got a textbook you don't need? Swap it for a calculator. Direct item-to-item trading made simple.",
    icon: Repeat,
    color: "text-accent-peach"
  }
];

export default function Intro() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Animate Cards
    const cards = gsap.utils.toArray('.product-card');
    gsap.set(cards, { opacity: 0, y: 150, scale: 0.8, rotation: 0 });
    
    tl.to(cards, {
      opacity: 1,
      y: 0,
      scale: 1,
      rotation: (i) => {
        const match = PRODUCTS[i].className.match(/rotate-\[(-?\d+)deg\]/);
        return match ? parseInt(match[1]) : 0;
      },
      duration: 1.2,
      stagger: 0.15,
      ease: "expo.out",
    });

    // Animate Text block
    gsap.set(textRef.current, { opacity: 0, y: 50 });
    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power4.out",
    }, "-=0.8");

    // Parallax mouse effect
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 40;
      const yPos = (clientY / window.innerHeight - 0.5) * 40;
      
      gsap.to(cards, {
        x: xPos,
        y: yPos,
        duration: 1,
        ease: "power2.out",
        stagger: 0.02
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Scroll Animation for Summary Section
    if (summaryRef.current) {
      const summaryCards = summaryRef.current.querySelectorAll('.summary-card');
      gsap.fromTo(
        summaryCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: "back.out(1.2)",
          scrollTrigger: {
            trigger: summaryRef.current,
            start: "top 75%",
          }
        }
      );
    }

    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="w-full relative overflow-x-hidden">
      
      {/* Background Blobs (Fixed) */}
      <div className="bg-blob blob-1 fixed top-0" />
      <div className="bg-blob blob-2 fixed bottom-0" />
      <div className="bg-blob blob-3 fixed top-[40%]" />
      
      {/* Hero Section */}
      <div ref={heroRef} className="w-full min-h-screen relative flex items-center justify-center pt-20 pb-10">
        
        {/* Product Cards Cascade */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          {PRODUCTS.map((prod) => (
            <div key={prod.id} className={`product-card glass-card p-3 shadow-xl ${prod.className}`}>
              <div className="rounded-xl overflow-hidden mb-3 h-48 bg-gray-100">
                <img src={prod.image} alt={prod.title} className="w-full h-full object-cover" />
              </div>
              <div className="px-1 flex justify-between items-center">
                <h3 className="font-semibold text-sm text-gray-800 truncate pr-2">{prod.title}</h3>
                <span className="font-bold text-accent-purple">{prod.price}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Center Hero Content */}
        <div ref={textRef} className="relative z-10 glass-card !bg-white/80 !backdrop-blur-2xl p-8 md:p-14 text-center max-w-2xl mx-4 shadow-2xl border-white flex flex-col items-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-accent-purple/10 text-accent-purple font-bold text-xs tracking-wider mb-6">
            THE COLLEGE MARKETPLACE
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
            Trade. Sell. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-purple to-accent-pink">
              Elevate.
            </span>
          </h1>
          <p className="text-lg text-gray-600 mb-10 max-w-md mx-auto font-medium">
            The most beautiful way to buy, sell, and swap items with verified students on your campus.
          </p>
          <button
            onClick={() => navigate("/login")}
            className="vibrant-button px-10 py-4 rounded-full font-bold text-lg flex items-center gap-3 transition-transform hover:scale-105"
          >
            Enter Marketplace <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-60">
          <span className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">Discover</span>
          <div className="w-px h-10 bg-gray-400"></div>
        </div>
      </div>

      {/* Summary Section (What is What) */}
      <div ref={summaryRef} className="w-full min-h-[70vh] flex flex-col items-center justify-center py-20 px-4 relative z-10">
        <div className="text-center max-w-3xl mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Built for Students</h2>
          <p className="text-lg text-gray-600 font-medium leading-relaxed">
            We reimagined the college classifieds experience. No more sketchy meetups, no more hidden fees. 
            Just a beautiful, secure platform where your university email is your verified pass.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
          {FEATURES.map((feat, i) => (
            <div key={i} className="summary-card glass-card p-8 border-white/80 shadow-lg hover:-translate-y-2 transition-transform duration-300">
              <div className={`w-14 h-14 rounded-2xl bg-white/70 shadow-inner flex items-center justify-center mb-6 border border-white`}>
                <feat.icon className={`w-7 h-7 ${feat.color}`} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feat.title}</h3>
              <p className="text-gray-600 font-medium leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
