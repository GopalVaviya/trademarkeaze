"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ClientSkeleton from "./skeletons/client-skeleton";

const OurClient = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Client images array from 1 to 12
  const clientImages = Array.from({ length: 12 }, (_, i) => `/client/client${i + 1}.jpeg`);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted || isLoading) {
    return <ClientSkeleton />;
  }

  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-blue-50 via-blue-50 to-white">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header with gradient underline */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
            <span className="text-orange-500 font-medium tracking-wider uppercase text-xs sm:text-sm">Our Clients</span>
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
          </div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-950 mb-4 relative"
          >
            Trusted by <span className="text-orange-400 relative inline-block">
              Leading Brands
              <span className="absolute -bottom-1 left-0 w-full h-2 bg-orange-300/20 rounded-full"></span>
            </span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed"
          >
            We take pride in serving businesses of all sizes, from startups to established enterprises.
          </motion.p>
        </div>

        {/* Responsive client logo grid with hover effects */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
          {clientImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-lg shadow-md hover:shadow-xl p-4 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Background effects */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 via-transparent to-orange-50/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-100/20 to-orange-100/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"></div>
              
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              
              {/* Logo container */}
              <div className="relative w-full h-32 flex items-center justify-center">
                <Image
                  src={image}
                  alt={`Client ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
                  className="object-contain p-2 transition-transform duration-500 group-hover:scale-110"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurClient;