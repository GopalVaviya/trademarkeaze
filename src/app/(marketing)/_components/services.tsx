"use client";

import { useState, useEffect, useRef } from "react";
import { Handshake, BookOpenCheck, BookCheck, Copyright, HandCoins, Sparkles, ChevronRight, Building2, BadgeCheck, FilePlus, Palette } from "lucide-react";
import ServicesSkeleton from "./skeletons/services-skeleton";

interface ServiceCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  index: number;
}

const ServiceCard = ({ icon: Icon, title, description, index }: ServiceCardProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 25; 
    const rotateY = (centerX - x) / 25;
    
    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px) scale(1.02)`;
  };
  
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px) scale(1)';
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      className={`group relative h-full overflow-hidden rounded-2xl backdrop-filter backdrop-blur-sm bg-gradient-to-br from-white/95 via-white/90 to-white/80 shadow-xl border border-white/20 transition-all duration-500 hover:shadow-2xl hover:border-orange-300/30 ${isHovered ? 'border-orange-300/30' : ''}`}
      style={{ 
        transformStyle: "preserve-3d",
        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
        animationDelay: `${index * 100}ms`
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
    >
      <div className="absolute inset-0 bg-grid-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <div className="absolute -top-px left-[10%] right-[10%] h-[1px] bg-gradient-to-r from-transparent via-orange-300/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 bg-gradient-to-tr from-orange-300/30 to-transparent rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
      
      <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-5 w-20 h-20 flex items-center justify-center mb-6 shadow-sm border border-gray-100 group-hover:border-orange-300/50 group-hover:shadow-orange-300/10 transition-all duration-500 mx-auto md:mx-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-orange-300/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <Icon strokeWidth={1.5} size={35} className="text-blue-950 group-hover:text-orange-500 transition-colors duration-500 relative z-10" />

          <div className="absolute inset-0 bg-orange-300/0 group-hover:bg-orange-300/10 blur-md transition-colors duration-500"></div>
        </div>
        
        <h3 className="text-xl sm:text-2xl font-bold text-blue-950 mb-4 text-center md:text-left group-hover:text-blue-800 transition-colors duration-300 relative">
          {title}
          <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-orange-300 to-orange-300/50 group-hover:w-[40%] transition-all duration-700 ease-out"></span>
        </h3>
        
        <p className="text-sm sm:text-base text-gray-600 group-hover:text-gray-700 transition-colors duration-300 mb-8 text-center md:text-left flex-grow leading-relaxed">
          {description}
        </p>
        
        <div className={`mt-auto flex items-center gap-2 text-orange-400 font-medium opacity-0 group-hover:opacity-100 transform ${isHovered ? 'translate-y-0 translate-x-1' : 'translate-y-2'} transition-all duration-500 justify-center md:justify-start`}>
          <span>Learn more</span>
          <ChevronRight size={16} className={`transition-transform duration-300 ${isHovered ? 'translate-x-1' : ''}`} />
        </div>
      </div>
      
      <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-r-[60px] border-b-transparent border-r-white/0 group-hover:border-r-orange-300/10 transition-all duration-500 opacity-0 group-hover:opacity-100"></div>
    </div>
  );
};

const Services = () => {  
  const [isLoading, setIsLoading] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const currentSection = sectionRef.current;
  
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && currentSection) {
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
  
    if (currentSection) {
      observer.observe(currentSection);
    }
  
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  
    return () => {
      if (currentSection) {
        observer.disconnect();
      }
      clearTimeout(timer);
    };
  }, []);
  

  if (isLoading) {
    return <ServicesSkeleton />;
  }

  const services = [
    { 
      icon: Handshake, 
      title: "Trademark Services", 
      description: "Secure your brand identity with our comprehensive trademark registration and protection services." 
    },
    { 
      icon: Copyright, 
      title: "Logo Copyright", 
      description: "Protects the artistic rendering of the tree, preventing others from copying the exact design." 
    },
    { 
      icon: Palette, 
      title: "Design Registration", 
      description: "Safeguard the unique visual design of your product with professional design registration services." 
    },
    { 
      icon: BookOpenCheck, 
      title: "ISO Registration", 
      description: "Achieve international quality standards with our expert ISO registration and compliance services." 
    },
    { 
      icon: FilePlus, 
      title: "FSSAI Registration", 
      description: "Get your food business compliant with FSSAI standards quickly and hassle-free." 
    },
    { 
      icon: Building2, 
      title: "Pvt Ltd/LLP Registration", 
      description: "Start your company the right way with expert assistance in Private Limited or LLP formation." 
    },
    { 
      icon: BadgeCheck, 
      title: "MSME Registration", 
      description: "Register your micro, small, or medium enterprise to access government benefits and schemes." 
    },
    { 
      icon: BookCheck, 
      title: "CE Marking", 
      description: "Indicates that a product meets European Union (EU) safety, health, and environmental protection standards." 
    },
    { 
      icon: HandCoins, 
      title: "GMP", 
      description: "A system that ensures products are consistently made and controlled to meet quality standards, especially in pharmaceuticals, food, and cosmetics." 
    },
  ];
  

  return (
    <section 
      id="services" 
      ref={sectionRef}
      className="relative px-6 py-16 sm:py-20 md:py-24 md:px-10 lg:px-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/90 to-blue-50/80 -z-10"></div>
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:30px_30px] opacity-[0.03]"></div>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300/30 to-transparent"></div>
        
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
        
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-orange-300/40 animate-float" style={{ animationDuration: "15s" }}></div>
        <div className="absolute top-3/4 left-2/3 w-2 h-2 rounded-full bg-orange-300/40 animate-float" style={{ animationDuration: "18s", animationDelay: "2s" }}></div>
        <div className="absolute top-1/2 right-1/4 w-1 h-1 rounded-full bg-blue-400/40 animate-float" style={{ animationDuration: "20s", animationDelay: "1s" }}></div>
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <div className="h-[1px] w-5 bg-orange-400"></div>
            <span className="text-orange-500 font-medium tracking-wider uppercase text-xs sm:text-sm">What We Offer</span>
            <div className="h-[1px] w-5 bg-orange-400"></div>
          </div>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-950 mb-6">
            Our <span className="text-orange-500">Services</span>
          </h2>
          
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            At Trademark Eaze, we understand the value of your intellectual property and provide comprehensive solutions to protect and enhance your business assets.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative">

          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-300/20 to-transparent opacity-0 sm:opacity-30 pointer-events-none"></div>
          
          {services.map((service, index) => (
            <div 
              key={index}
              className={`${index === 4 ? 'lg:col-start-2' : ''} opacity-0 animate-fade-in-slide`}
              style={{ animationDelay: `${500 + index * 200}ms`, animationFillMode: "forwards" }}
            >
              <ServiceCard 
                icon={service.icon} 
                title={service.title} 
                description={service.description}
                index={index}
              />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-14 md:mt-20 opacity-0 animate-fade-in" style={{ animationDelay: "1.8s", animationFillMode: "forwards" }}>
          <div className="relative inline-flex items-center justify-center px-6 py-4 rounded-full backdrop-blur-sm bg-white/80 shadow-lg border border-white hover:shadow-xl hover:border-orange-300/30 transition-all duration-300 group cursor-pointer overflow-hidden">

            <div className="absolute inset-0 bg-gradient-to-r from-orange-300/0 via-orange-300/10 to-orange-300/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <Sparkles size={18} className="text-orange-500 mr-3 animate-float" />
            <span className="text-blue-950 font-medium">Protecting Your Innovation</span>
            
            <div className="absolute -inset-px bg-gradient-to-r from-orange-300/0 via-orange-300/10 to-orange-300/0 opacity-0 group-hover:opacity-100 blur-lg transition-opacity duration-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;