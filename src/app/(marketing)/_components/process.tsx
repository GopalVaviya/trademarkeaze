"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { ArrowRight, Clock, FileText, CreditCard, ChevronRight } from "lucide-react";
import Link from "next/link";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  imageSrc: string;
  icon: React.ReactNode;
  delay?: number;
}

const ProcessStep = ({ number, title, description, imageSrc, icon, delay = 0 }: ProcessStepProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 30;
    const rotateY = (centerX - x) / 30;
    
    cardRef.current.style.transform = `
      perspective(1000px) 
      rotateX(${rotateX}deg) 
      rotateY(${rotateY}deg) 
      translateZ(10px) 
      scale(1.02)
    `;
  };
  
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)';
    setIsHovered(false);
  };
  
  return (
    <div 
      className="relative opacity-0 animate-fade-in-slide"
      style={{ animationDelay: `${delay}ms`, animationFillMode: "forwards" }}
    >
      <div 
        ref={cardRef}
        className="group relative h-full bg-gradient-to-br from-white/90 via-white/95 to-white/80 backdrop-blur-sm rounded-3xl shadow-xl overflow-hidden transition-all duration-500 hover:shadow-2xl border border-white/30 hover:border-orange-300/30"
        style={{ 
          transformStyle: "preserve-3d",
          transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)"
        }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-blue-400/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 bg-orange-300/20 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        <div className="absolute inset-0 bg-grid-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
        
        <div className="relative h-52 sm:h-56 md:h-60 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/80 to-blue-800/20 mix-blend-multiply z-10"></div>
          <div className="absolute inset-0 bg-grid-white opacity-10 mix-blend-overlay z-10"></div>
          <Image
            src={imageSrc}
            alt={`Process step ${number}`}
            width={500}
            height={350}
            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
          />
          
          <div className="absolute top-5 right-5 bg-gradient-to-br from-orange-400 to-orange-500 text-white font-bold rounded-full w-12 h-12 flex items-center justify-center shadow-lg z-20 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
            <div className="absolute inset-0 rounded-full bg-orange-400 opacity-0 group-hover:opacity-20 animate-ping" style={{ animationDuration: '2s' }}></div>
            {number}
          </div>
          
          <div className="absolute -bottom-6 left-6 transform translate-y-1/2 bg-white rounded-full p-3.5 shadow-xl z-20 border border-white/50 transition-all duration-500 group-hover:shadow-orange-300/20">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-300/10 to-orange-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            {icon}
          </div>
        </div>
        
        <div className="p-7 pt-10">
          <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-3 group-hover:text-blue-800 transition-colors duration-300 relative">
            {title}
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-300 to-orange-300/50 group-hover:w-2/5 transition-all duration-700 ease-out"></span>
          </h3>
          
          <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 leading-relaxed">
            {description}
          </p>
          
          <div className="mt-8 flex justify-end">
            <div 
              className={`inline-flex items-center text-orange-500 gap-1.5 font-medium transform ${isHovered ? 'translate-x-1 opacity-100' : 'translate-x-0 opacity-0'} transition-all duration-500 ease-out`}
            >
              <span className="text-sm">Learn more</span>
              <ChevronRight size={16} className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-r-[60px] border-b-transparent border-r-white/0 group-hover:border-r-orange-300/10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
      </div>
    </div>
  );
};

const Process = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    
    return () => {
      if (sectionRef.current) {
        observer.disconnect();
      }
    };
  }, []);

  const steps = [
    {
      number: "01",
      title: "Submit Your Trademark Information",
      description: "Spend a couple of minutes filling out a simple questionnaire. This will initiate your respective IPO trademark registration process.",
      imageSrc: "/process_img1.webp",
      icon: <FileText size={24} className="text-blue-950 group-hover:text-orange-500 transition-colors duration-500" />
    },
    {
      number: "02",
      title: "Select Service & Make the Payment",
      description: "Get all the details in order! Select your coveted service with Trademark Eaze & make the payment for your desired services.",
      imageSrc: "/process_img2.webp",
      icon: <CreditCard size={24} className="text-blue-950 group-hover:text-orange-500 transition-colors duration-500" />
    },
    {
      number: "03",
      title: "Thorough Evaluation & Filing",
      description: "To ensure that your trademark is completely unique, our team conducts a thorough trademark search across numerous databases and then file your trademark.",
      imageSrc: "/process_img3.webp",
      icon: <Clock size={24} className="text-blue-950 group-hover:text-orange-500 transition-colors duration-500" />
    },
  ];

  return (
    <section 
      id="process"
      ref={sectionRef}
      className="relative py-20 px-6 md:py-28 md:px-12 lg:px-20 bg-gradient-to-br from-blue-50/80 via-white to-blue-50/80 overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03]"></div>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300/30 to-transparent"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
        
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-orange-300/40 animate-float" style={{ animationDuration: "15s" }}></div>
        <div className="absolute top-3/4 left-2/3 w-2 h-2 rounded-full bg-orange-300/40 animate-float" style={{ animationDuration: "18s", animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 rounded-full bg-blue-400/40 animate-float" style={{ animationDuration: "20s", animationDelay: "1s" }}></div>
      </div>

      <div className={`relative flex flex-col items-center max-w-4xl mx-auto mb-16 md:mb-20 transition-all duration-1000 ease-out ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
          <div className="h-[1px] w-5 bg-orange-400"></div>
          <span className="text-orange-500 font-medium tracking-wider uppercase text-xs sm:text-sm">OUR PROCESS</span>
          <div className="h-[1px] w-5 bg-orange-400"></div>
        </div>
        
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-blue-950 mb-8 relative">
          Get Your Trademark Registered in <span className="text-orange-500 relative inline-block">
            3 Simple Steps
            <svg className="absolute -bottom-2 left-0 w-full h-8" viewBox="0 0 100 15" preserveAspectRatio="none">
              <path d="M0,5 C30,15 70,15 100,5 L100,15 L0,15 Z" fill="url(#gradient)" opacity="0.3"></path>
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FB923C" stopOpacity="0.1" />
                  <stop offset="50%" stopColor="#FB923C" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#FB923C" stopOpacity="0.1" />
                </linearGradient>
              </defs>
            </svg>
          </span>
        </h2>
        
        <p className="text-base sm:text-lg text-center text-gray-600 max-w-3xl leading-relaxed">
          As per the regulations governing trademarks, we have developed a comprehensive and legally sound registration process for our trademarks. Our trademark registration process is designed to provide our clients with an efficient and effective means of protecting their intellectual property rights.
        </p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {steps.map((step, index) => (
          <ProcessStep
            key={index}
            number={step.number}
            title={step.title}
            description={step.description}
            imageSrc={step.imageSrc}
            icon={step.icon}
            delay={800 + index * 200}
          />
        ))}
      </div>

      <div className="mt-20 text-center opacity-0 animate-fade-in" style={{ animationDelay: "1600ms", animationFillMode: "forwards" }}>
        <div className="relative inline-block group">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 via-orange-400/30 to-orange-400/0 rounded-full blur-xl opacity-0 group-hover:opacity-70 transition-opacity duration-700 scale-150"></div>
          <Button 
            className="relative bg-gradient-to-r from-blue-300 to-orange-300 hover:from-orange-300 hover:to-blue-300 text-white rounded-full px-10 py-7 text-lg font-medium transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-900/20 group-hover:translate-y-[-2px]"
          >
            <Link href="/contact" className="relative flex items-center">
              <span className="relative z-10">GET STARTED TODAY</span>
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 relative z-10" />
              
              <div className="absolute inset-0 w-full h-full overflow-hidden rounded-full">
                <div className="absolute -top-[150%] -right-[150%] w-[120%] h-[120%] bg-gradient-to-r from-white/5 via-white/20 to-white/5 skew-x-[-30deg] transition-all duration-1000 ease-in-out group-hover:-right-[180%] group-hover:scale-110"></div>
                <div className="absolute -bottom-full left-0 w-full h-full bg-gradient-to-t from-orange-300/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:bottom-0 transition-all duration-700"></div>
              </div>
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

export default Process;