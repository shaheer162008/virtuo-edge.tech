"use client";

import React from "react";
import Image from "next/image";

const HeroSection = () => {
  // Add scroll handling function
  const handleScroll = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen w-full bg-[#0f1419] md:bg-gradient-to-b md:from-[#0f1419] md:via-[#0a0d14] md:to-[#0f1419] pt-24 md:pt-28 px-4 md:px-6 lg:px-16 overflow-hidden">
      {/* Smooth Gradient Lights - No Hard Edges */}
      <div className="absolute -top-40 right-0 w-[600px] h-[600px] rounded-full bg-[#135ACD]/10 blur-[150px] pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-[#135ACD]/5 blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto min-h-[calc(100vh-120px)] flex flex-col lg:grid lg:grid-cols-2 items-center gap-8 lg:gap-16 relative z-10">
        {/* Image Section with Animation */}
        <div className="relative order-1 lg:order-2 w-full flex justify-center lg:justify-end">
          <Image
            src="/hero.png"
            alt="Digital Vision Illustration"
            width={600}
            height={600}
            className="w-full max-w-[320px] sm:max-w-[380px] md:max-w-[450px] lg:max-w-[550px] h-auto relative z-10 drop-shadow-2xl"
            priority
          />
        </div>

        {/* Text Content with Premium Typography */}
        <div className="flex flex-col justify-center order-2 lg:order-1 w-full space-y-6 md:space-y-8">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-white via-[#FFFFFF] to-[#c5d9ff] bg-clip-text text-transparent leading-tight">
              Empowering Your <span className="text-[#135ACD]">Digital</span> Vision
            </h1>
            <p className="text-lg sm:text-xl text-gray-400 font-light leading-relaxed max-w-2xl">
              We build smart solutions for smarter businesses. Transform your ideas into powerful digital experiences.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              onClick={() => handleScroll('services')}
              className="group relative px-8 sm:px-10 py-4 rounded-lg font-bold text-lg overflow-hidden transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#135ACD] via-[#1a6dd4] to-[#135ACD] group-hover:from-[#1a6dd4] group-hover:to-[#0d47a1] transition-all duration-300" />
              <div className="absolute inset-0.5 bg-[#0f1419] rounded-[6px]" />
              <span className="relative flex items-center justify-center text-white font-bold group-hover:translate-x-1 transition-transform">
                Our Services <span className="ml-2">→</span>
              </span>
            </button>
            
            <button
              onClick={() => handleScroll('portfolio')}
              className="group px-8 sm:px-10 py-4 rounded-lg font-bold text-lg border-2 border-[#135ACD]/50 text-[#FFFFFF] hover:border-[#135ACD] hover:bg-[#135ACD]/10 transition-all duration-300"
            >
              View Portfolio
            </button>
          </div>
        </div>
      </div>
      {/* Scroll Indicator - Hidden on Mobile */}
      <div className="hidden md:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 flex-col items-center gap-2">
        <span className="text-gray-500 text-sm">Scroll to explore</span>
        <svg className="w-5 h-5 text-[#135ACD] animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;