"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import WorkflowSkeleton from "./skeletons/workflow-skeleton";

const Workflow = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted || isLoading) {
    return <WorkflowSkeleton />;
  }

  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-blue-50/90 via-white to-blue-50/80">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.04]" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-300/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex justify-center mb-4 sm:mb-5"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-blue-100 text-blue-700 text-xs sm:text-sm font-medium shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
            Step-by-step guide
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-950 text-center mb-3 sm:mb-4 px-2"
        >
          Trademark Registration Process
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto text-center mb-10 sm:mb-12 md:mb-14"
        >
          A complete step-by-step journey from filing to registration.
        </motion.p>

        {/* Image: responsive + attractive container */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="relative w-full"
        >
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl shadow-blue-900/10 ring-1 ring-blue-100/50 bg-white/50 p-2 sm:p-3 md:p-4">
            <div className="relative w-full aspect-[5/3] sm:aspect-[16/9] min-h-[200px] sm:min-h-[280px] md:min-h-[360px] rounded-xl sm:rounded-2xl overflow-hidden bg-gray-50">
              <Image
                src="/workflow.png"
                alt="Trademark Registration Process Flow"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 1024px"
                className="object-contain object-center"
                priority
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Workflow;
