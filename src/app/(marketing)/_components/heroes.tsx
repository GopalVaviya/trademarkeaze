"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ShieldCheck, ShieldUser, Phone, Sparkles, ArrowRight, CheckCircle2, Award, BarChart3 } from 'lucide-react';
import HeroesSkeleton from "./skeletons/heroes-skeleton";
import Link from "next/link";

const Heroes = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsMounted(true);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
      setIsVisible(true);
    }, 800);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }
    
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  if (!isMounted || isLoading) {
    return <HeroesSkeleton />;
  }

  return (
    <div 
      ref={heroRef}
      id="home" 
      className="relative min-h-[100svh] bg-gradient-to-br from-[#051b30] via-[#092942] to-[#0e3d63] text-blue-300 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:50px_50px] opacity-20"></div>
        <div className="absolute top-[10%] right-[20%] w-72 h-72 bg-[#e1af7e]/5 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-[#e1af7e]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: "1s" }}></div>
        <div className="absolute top-[40%] left-[30%] w-64 h-64 bg-blue-500/5 rounded-full blur-[80px] animate-pulse" style={{ animationDelay: "2s" }}></div>

        <div className="absolute top-20 left-[5%] w-1 h-1 bg-[#e1af7e]/80 rounded-full shadow-[0_0_10px_5px_rgba(225,175,126,0.3)] animate-float" style={{ animationDuration: "15s" }}></div>
        <div className="absolute top-[30%] right-[10%] w-1 h-1 bg-[#e1af7e]/80 rounded-full shadow-[0_0_10px_5px_rgba(225,175,126,0.3)] animate-float" style={{ animationDuration: "25s", animationDelay: "2s" }}></div>
        <div className="absolute bottom-[15%] left-[20%] w-1 h-1 bg-[#e1af7e]/80 rounded-full shadow-[0_0_10px_5px_rgba(225,175,126,0.3)] animate-float" style={{ animationDuration: "20s", animationDelay: "5s" }}></div>
      </div>

      <div 
        ref={contentRef} 
        className={`relative z-10 container mx-auto px-4 md:px-6 xl:px-8 py-16 md:py-24 transition-all duration-1000 ease-out ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        }`}
      >
        <div className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-[2.5rem] backdrop-blur-sm bg-white/[0.02] shadow-[0_0_40px_rgba(0,0,0,0.2)] border border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 p-6 sm:p-8 md:p-12 lg:p-16">
            <div className="flex flex-col gap-8 flex-1 max-w-2xl text-center lg:text-left">
              <div className="inline-flex mx-auto lg:mx-0 gap-3 items-center bg-white/10 backdrop-blur-md rounded-full px-4 sm:px-6 py-2.5 shadow-lg border border-white/20 transform hover:translate-y-[-5px] hover:shadow-[0_10px_20px_rgba(225,175,126,0.2)] transition-all duration-300">
                <div className="p-2 rounded-full bg-[#e1af7e]/20">
                  <ShieldCheck className="text-[#e1af7e]" size={20} />
                </div>
                <div className="text-sm sm:text-base font-medium text-white">Defend Your Brand&apos;s Identity</div>
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-none tracking-tight">
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 animate-fade-in-slide">
                  Protect Your
                </span>
                <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-[#e1af7e] to-[#f0d4b4] animate-fade-in-slide" style={{ animationDelay: "0.5s" }}>
                  Intellectual Property
                </span>
              </h1>
              
              <div className="space-y-6 opacity-0 animate-fade-in" style={{ animationDelay: "1s", animationFillMode: "forwards" }}>
                <p className="text-lg md:text-xl text-blue-100/90 leading-relaxed">
                  Your One-Stop Solution for Trademark Services,
                  ISO Registration, and Design Registration
                </p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
                  {[
                    { icon: <CheckCircle2 className="w-5 h-5" />, text: "Expert Trademark Services" },
                    { icon: <CheckCircle2 className="w-5 h-5" />, text: "Copyright Registration" },
                    { icon: <CheckCircle2 className="w-5 h-5" />, text: "Design Registration" },
                    { icon: <CheckCircle2 className="w-5 h-5" />, text: "ISO Registration" }
                  ].map((feature, index) => (
                    <div 
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-sm hover:bg-white/10 transition-all duration-300 group"
                      style={{ animationDelay: `${1.2 + index * 0.2}s`, animationFillMode: "forwards" }}
                    >
                      <div className="flex-shrink-0 p-2 rounded-lg bg-[#e1af7e]/20 group-hover:bg-[#e1af7e]/30 transition-all duration-300">
                        <div className="text-[#e1af7e]">{feature.icon}</div>
                      </div>
                      <span className="text-white group-hover:text-blue-50 transition-colors duration-300">{feature.text}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 items-center justify-center lg:justify-start mt-4 opacity-0 animate-fade-in" style={{ animationDelay: "1.8s", animationFillMode: "forwards" }}>
                <Link href="services" className="w-full sm:w-auto">
                  <Button 
                    variant="primary" 
                    size="lg" 
                    className="group w-full sm:w-auto text-base px-8 py-6 bg-gradient-to-r from-[#e1af7e] to-[#d39b6b] hover:from-[#d39b6b] hover:to-[#e1af7e] text-[#051b30] font-medium rounded-full shadow-[0_8px_20px_rgba(225,175,126,0.3)] hover:shadow-[0_15px_30px_rgba(225,175,126,0.4)] transform hover:translate-y-[-3px] transition-all duration-500 flex items-center justify-center gap-2"
                  >
                    Get Started
                    <ArrowRight className="w-5 h-5 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                  </Button>
                </Link>
                <div className="flex gap-4 justify-center items-center group transform hover:translate-y-[-3px] transition-all duration-300">
                  <div className="p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 shadow-lg group-hover:bg-[#e1af7e]/20 transition-all duration-300">
                    <Phone size={20} className="text-[#e1af7e]" />
                  </div>
                  <a href="tel:+919978880704" className="text-white font-medium cursor-pointer hover:text-[#e1af7e] transition duration-300">+91 9978880704</a>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 mt-8 opacity-0 animate-fade-in" style={{ animationDelay: "2.2s", animationFillMode: "forwards" }}>
                {[
                  { icon: <ShieldUser size={24} />, number: "2700+", text: "Trademarks" },
                  { icon: <BarChart3 size={24} />, number: "3+", text: "Years Experience" }
                ].map((stat, index) => (
                  <div 
                    key={index} 
                    className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-md hover:shadow-[0_10px_30px_rgba(255,255,255,0.1)] transform hover:translate-y-[-5px] transition-all duration-500"
                  >
                    <div className="p-3 rounded-full bg-[#e1af7e]/20">
                      <div className="text-[#e1af7e]">{stat.icon}</div>
                    </div>
                    <div className="text-3xl font-bold text-white mt-2">{stat.number}</div>
                    <div className="text-sm text-blue-200">{stat.text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0 opacity-0 animate-fade-in" style={{ animationDelay: "0.7s", animationFillMode: "forwards" }}>
              <div className="relative p-2 rounded-[2rem] bg-gradient-to-br from-[#e1af7e]/20 to-transparent backdrop-blur-md border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] transform hover:rotate-1 hover:scale-[1.02] transition-all duration-700">
                <div className="absolute inset-0 bg-gradient-to-br from-[#e1af7e]/20 to-transparent rounded-[2rem] blur-md opacity-50 animate-pulse"></div>
                <div className="relative rounded-[1.8rem] overflow-hidden">
                  <Image
                    src="/hero2.jpg"
                    alt="Brand Protection Image"
                    width={600}
                    height={600}
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                    priority
                  />
                </div>
                
                <div className="absolute -top-6 -right-6 p-4 rounded-full bg-gradient-to-br from-[#e1af7e] to-[#d39b6b] shadow-xl">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -bottom-6 -left-6 p-4 rounded-full bg-gradient-to-br from-[#e1af7e] to-[#d39b6b] shadow-xl">
                  <ShieldCheck className="w-6 h-6 text-white" />
                </div>
                
                <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl backdrop-blur-md bg-black/40 border border-white/10 shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-[#e1af7e]/30">
                      <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">Premium Protection</div>
                      <div className="text-xs text-blue-200">Secure your intellectual assets</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Heroes;