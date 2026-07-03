import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import gsap from "gsap";

function AnimatedLogo() {
  const logoRef = useRef<SVGSVGElement>(null);
  const flameRef = useRef<SVGGElement>(null);

  useEffect(() => {
    // Floating animation for the whole logo
    gsap.to(logoRef.current, {
      y: -15,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });

    // Flickering/scaling animation for the flame
    gsap.to(flameRef.current, {
      scale: 1.05,
      transformOrigin: "bottom center",
      duration: 0.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }, []);

  return (
    <svg ref={logoRef} viewBox="0 0 100 150" className="w-64 h-64 drop-shadow-[0_0_30px_rgba(20,184,166,0.4)]">
      {/* Flame */}
      <g ref={flameRef} className="origin-bottom">
        <path d="M 35 45 C 25 35, 25 20, 35 10 C 40 20, 50 25, 45 40 C 40 45, 35 45, 35 45 Z" fill="#fbbf24" />
        <path d="M 50 35 C 45 25, 45 15, 55 5 C 60 15, 65 20, 60 30 C 55 35, 50 35, 50 35 Z" fill="#f59e0b" />
      </g>
      
      {/* Letter K */}
      <path d="M 25 55 L 40 55 L 35 140 L 20 140 Z" fill="#06b6d4" />
      <path d="M 42 100 C 60 100, 80 80, 85 60 C 70 70, 50 90, 42 100 Z" fill="#06b6d4" />
      <path d="M 40 105 C 60 105, 80 120, 85 140 C 70 140, 50 120, 35 140 Z" fill="#06b6d4" />
    </svg>
  );
}

type AuthMode = "login" | "signup" | "forgot";

export default function Login() {
  const navigate = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const tl = gsap.timeline();
    
    tl.fromTo(
      leftContentRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: "expo.out" }
    )
    .fromTo(
      cardRef.current,
      { opacity: 0, x: 50 },
      { opacity: 1, x: 0, duration: 1, ease: "power4.out" },
      "-=0.6"
    );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!email) {
      setError("Email is required.");
      return;
    }
    
    // Basic inline validation for .edu
    if (!email.endsWith(".edu") && !email.endsWith(".ac.in")) {
      setError("Please use a valid university email address (.edu or .ac.in).");
      return;
    }

    if (mode !== "forgot" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // If validation passes
    if (mode === "forgot") {
      alert("Password reset link sent to your university email!");
      setMode("login");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="flex h-screen w-full overflow-hidden relative">
      
      {/* Animated Logo - Left Side */}
      <div className="hidden lg:flex w-1/2 h-full relative z-0 items-center justify-center flex-col p-10">
        <div ref={leftContentRef} className="flex flex-col items-center justify-center">
          <AnimatedLogo />
          <h2 className="text-4xl font-extrabold text-gray-900 mt-8 mb-2">Join Your Campus</h2>
          <p className="text-gray-600 font-medium text-center max-w-md">Connect with peers, trade safely, and save money using the most trusted student marketplace.</p>
        </div>
      </div>

      {/* Auth Form - Right Side */}
      <div className="w-full lg:w-1/2 h-full flex items-center justify-center p-6 relative z-10 bg-white/30 backdrop-blur-sm">
        <div 
          ref={cardRef}
          className="w-full max-w-md glass-card p-8 md:p-10 shadow-2xl relative overflow-hidden"
        >
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
              {mode === "login" && "Welcome Back"}
              {mode === "signup" && "Create Account"}
              {mode === "forgot" && "Reset Password"}
            </h1>
            <p className="text-gray-500 text-[13px] font-medium">
              {mode === "login" && "Enter your university email to continue"}
              {mode === "signup" && "Use your university email to get verified automatically"}
              {mode === "forgot" && "We'll send a recovery link to your email"}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            
            <div className="relative group">
              <input 
                type="email" 
                id="email"
                value={email}
                onChange={e => {setEmail(e.target.value); setError("");}}
                className="glass-input w-full rounded-2xl px-4 pt-6 pb-2 text-gray-900 peer font-medium"
                placeholder=" "
              />
              <label 
                htmlFor="email"
                className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple"
              >
                University Email (.edu or .ac.in)
              </label>
            </div>

            {mode !== "forgot" && (
              <div className="relative group">
                <input 
                  type="password" 
                  id="password"
                  value={password}
                  onChange={e => {setPassword(e.target.value); setError("");}}
                  className="glass-input w-full rounded-2xl px-4 pt-6 pb-2 text-gray-900 peer font-medium"
                  placeholder=" "
                />
                <label 
                  htmlFor="password"
                  className="absolute left-4 top-4 text-gray-500 text-[11px] font-bold transition-all peer-placeholder-shown:text-[13px] peer-placeholder-shown:top-4 peer-focus:top-2 peer-focus:text-[11px] peer-focus:text-accent-purple"
                >
                  Password
                </label>
              </div>
            )}

            {error && (
              <p className="text-red-500 text-[12px] font-bold bg-red-50 p-2.5 rounded-lg border border-red-100">
                {error}
              </p>
            )}

            {mode === "login" && (
              <div className="flex items-center justify-between text-[13px] font-medium">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-accent-purple focus:ring-accent-purple w-3.5 h-3.5" />
                  <span className="text-gray-600">Remember me</span>
                </label>
                <button type="button" onClick={() => setMode("forgot")} className="text-accent-purple hover:text-purple-700 transition-colors font-bold">Forgot Password?</button>
              </div>
            )}

            <button 
              type="submit"
              className="vibrant-button w-full py-4 rounded-2xl font-bold text-[15px] mt-4 shadow-lg hover:shadow-xl"
            >
              {mode === "login" && "Login securely"}
              {mode === "signup" && "Join Marketplace"}
              {mode === "forgot" && "Send Reset Link"}
            </button>
            
            <div className="text-center text-gray-500 text-[13px] mt-6 font-medium">
              {mode === "login" ? (
                <>Don't have an account? <button type="button" onClick={() => setMode("signup")} className="text-accent-purple hover:text-purple-700 font-bold transition-colors ml-1">Sign up</button></>
              ) : (
                <>Already have an account? <button type="button" onClick={() => setMode("login")} className="text-accent-purple hover:text-purple-700 font-bold transition-colors ml-1">Login here</button></>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
