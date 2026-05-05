"use client";

import { useState } from "react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-[url('/bg-spices.png')] bg-cover bg-center bg-no-repeat"
      >
        <div className="absolute inset-0 bg-black/65 backdrop-blur-[2px]"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 w-full max-w-4xl mx-auto text-center">
        
        {/* Brand Name */}
        <div className="mb-8 animate-fade-in">
          <h2 className="text-sm md:text-base font-bold tracking-[0.3em] uppercase text-amber-400">
            GNSSpices
          </h2>
        </div>

        {/* Main Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 animate-fade-in-delayed drop-shadow-lg">
          Coming Soon
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-12 animate-fade-in-delayed-2 leading-relaxed">
          We are crafting an extraordinary collection of premium, authentic spices to elevate your culinary experience. Our online store is almost ready.
        </p>

        {/* Subscription Form */}
        <div className="w-full max-w-md animate-fade-in-delayed-2">
          {submitted ? (
            <div className="p-4 rounded-xl bg-green-500/20 border border-green-500/50 text-green-100 backdrop-blur-md">
              Thank you! We'll let you know when we launch.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                className="flex-1 px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 backdrop-blur-md transition-all duration-300"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_30px_rgba(245,158,11,0.5)] transform hover:-translate-y-0.5"
              >
                Notify Me
              </button>
            </form>
          )}
          <p className="text-sm text-zinc-400 mt-4">
            Be the first to know when we go live. No spam, we promise.
          </p>
        </div>

      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-black/80 to-transparent z-0 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black/80 to-transparent z-0 pointer-events-none"></div>
    </main>
  );
}
