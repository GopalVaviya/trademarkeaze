"use client";

import { useState, useEffect } from "react";
import { PenLine } from "lucide-react";

const BlogsPage = () => {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return null;

  return (
    <div className="w-full overflow-x-hidden">
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
        
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center relative z-10 opacity-0 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
          <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
            <PenLine size={18} strokeWidth={2.5} />
            <div className="text-sm font-bold uppercase tracking-wider">Blog</div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight">
            Our Blog Is Coming Soon
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-8">
            We&apos;re working on creating valuable content about trademark registration, brand protection, and intellectual property law.
          </p>
        </div>
      </section>
    </div>
  );
};

export default BlogsPage;
