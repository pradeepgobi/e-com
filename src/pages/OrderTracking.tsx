import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";
import { Package, Truck, CheckCircle2, ShoppingBag, ArrowLeft } from "lucide-react";
import confetti from "canvas-confetti";

const STEPS = [
  { id: 1, label: "Order Placed", icon: ShoppingBag, time: "10:30 AM" },
  { id: 2, label: "Packed", icon: Package, time: "11:15 AM" },
  { id: 3, label: "Out for Delivery", icon: Truck, time: "2:00 PM" },
  { id: 4, label: "Delivered", icon: CheckCircle2, time: "Just now" },
];

export default function OrderTracking() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  
  const progressLineRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Simulate the delivery process
    const tl = gsap.timeline();

    STEPS.forEach((_, index) => {
      tl.to({}, {
        duration: 1.5,
        onComplete: () => {
          setCurrentStep(index + 1);
          
          if (index === STEPS.length - 1) {
            // Trigger confetti on delivery success
            confetti({
              particleCount: 150,
              spread: 70,
              origin: { y: 0.6 },
              colors: ['#8b5cf6', '#f97316', '#14b8a6', '#ec4899']
            });
            
            // Success animation for the card
            gsap.to('.success-card', {
              scale: 1.02,
              boxShadow: '0 20px 50px rgba(20,184,166,0.3)',
              borderColor: '#14b8a6',
              duration: 0.5,
              yoyo: true,
              repeat: 1
            });
          }
        }
      });
    });

  }, []);

  return (
    <div className="pt-28 pb-12 px-4 max-w-3xl mx-auto">
      
      <button 
        onClick={() => navigate('/dashboard')}
        className="flex items-center gap-2 text-gray-500 hover:text-accent-purple font-bold text-sm mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Dashboard
      </button>

      <div className="success-card glass-card p-8 md:p-12 bg-white/80 border-white/80">
        
        <div className="text-center mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">Track Your Order</h1>
          <p className="text-gray-500 font-medium">Order ID: #VIT-9823471</p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-4 md:pl-8 max-w-md mx-auto space-y-10">
          
          {/* Connecting Line Background */}
          <div className="absolute top-2 bottom-2 left-[27px] md:left-[43px] w-1 bg-gray-200 rounded-full z-0" />
          
          {/* Active Progress Line */}
          <div 
            className="absolute top-2 left-[27px] md:left-[43px] w-1 bg-accent-purple rounded-full z-0 transition-all duration-1000 ease-in-out"
            style={{ height: currentStep === 0 ? '0%' : `${((currentStep - 1) / (STEPS.length - 1)) * 100}%` }}
          />

          {STEPS.map((step, index) => {
            const isActive = index < currentStep;
            const isLastActive = index === currentStep - 1;
            
            return (
              <div key={step.id} className="relative z-10 flex gap-6 items-start">
                
                {/* Icon Node */}
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-md transition-all duration-500 ${
                    isActive 
                      ? index === STEPS.length - 1 
                        ? 'bg-accent-teal text-white scale-110' 
                        : 'bg-accent-purple text-white' 
                      : 'bg-white border-2 border-gray-200 text-gray-300'
                  }`}
                >
                  <step.icon className={`w-5 h-5 ${isActive && isLastActive && index !== STEPS.length - 1 ? 'animate-pulse' : ''}`} />
                </div>

                {/* Content */}
                <div className={`flex-1 pt-1 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-40 translate-x-4'}`}>
                  <h3 className={`font-extrabold text-lg ${
                    isActive 
                      ? index === STEPS.length - 1 ? 'text-accent-teal' : 'text-gray-900' 
                      : 'text-gray-400'
                  }`}>
                    {step.label}
                  </h3>
                  <p className="text-xs text-gray-500 font-bold mt-1">
                    {isActive ? step.time : 'Pending'}
                  </p>
                </div>

              </div>
            );
          })}
        </div>
        
        {/* Success Message */}
        <div className={`mt-12 text-center transition-all duration-1000 ${currentStep === STEPS.length ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
          <div className="inline-block px-6 py-3 rounded-xl bg-teal-50 border border-teal-100 text-teal-700 font-bold shadow-sm">
            Delivery Completed Successfully! 🎉
          </div>
        </div>

      </div>
    </div>
  );
}
