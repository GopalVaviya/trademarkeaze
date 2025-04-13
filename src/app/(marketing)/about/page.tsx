"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Users, Award, Heart, Lightbulb, ArrowRight } from "lucide-react"
import { AboutSkeleton } from "../_components/skeletons/about-skeleton"

const About = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  if (!isMounted) return null;
  if (isLoading) return <AboutSkeleton />;

  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-br from-blue-50/80 via-white/90 to-blue-50/80">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:30px_30px] opacity-[0.03]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
        <div 
          className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm opacity-0 animate-fade-in"
          style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
        >
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
          <div className="text-sm font-bold uppercase tracking-wider text-orange-500 flex items-center gap-2">
            <Award size={18} strokeWidth={2.5} />
            About Us
          </div>
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
        </div>
        
        <h1 
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-950 mb-6 tracking-tight opacity-0 animate-fade-in"
          style={{ animationDelay: "200ms", animationFillMode: "forwards" }}
        >
          We&apos;re Here to <span className="relative inline-block">
            Protect 
            <span className="absolute -bottom-1 left-0 w-full h-2 bg-orange-300/20 rounded-full"></span>
          </span> Your Brand
        </h1>
        
        <p 
          className="text-gray-600 max-w-2xl mx-auto text-lg opacity-0 animate-fade-in"
          style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
        >
          Helping businesses secure their intellectual property with expertise and personalized service.
        </p>
      </div>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="max-w-3xl mx-auto text-center relative opacity-0 animate-fade-in"
            style={{ animationDelay: "400ms", animationFillMode: "forwards" }}
          >
            <div className="absolute -right-12 top-0 w-24 h-24 bg-orange-300/10 rounded-full blur-xl hidden md:block"></div>
            <div className="absolute -left-12 -bottom-12 w-24 h-24 bg-blue-300/10 rounded-full blur-xl hidden md:block"></div>
            
            <div className="relative py-8 px-4 sm:px-6 md:px-10 backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white/80">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-blue-950">Our Mission</h2>
              <p className="text-base md:text-lg mb-5 text-gray-700">
                To provide exceptional trademark services that help businesses protect their brand identity and intellectual property assets in an increasingly complex global marketplace.
              </p>
              <p className="text-gray-600">
                We believe in building long-term relationships with our clients based on trust, expertise, and a deep understanding of their business needs. Our goal is to be a partner in your success, not just a service provider.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50/50 to-white/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="text-center mb-12 opacity-0 animate-fade-in"
            style={{ animationDelay: "500ms", animationFillMode: "forwards" }}
          >
            <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
              <div className="text-sm font-semibold text-orange-500 flex items-center gap-2">
                <Users size={18} />
                Our Expert
              </div>
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-blue-950">
              Meet Our <span className="relative inline-block">
                Team
                <span className="absolute -bottom-1 left-0 w-full h-2 bg-orange-300/20 rounded-full"></span>
              </span>
            </h2>
            
            <p className="text-gray-600 max-w-3xl mx-auto">
              Our experienced professional is dedicated to providing the highest quality trademark services.
            </p>
          </div>
          
          <div className="flex justify-center">
            {[
              {
                name: "Rupen Desai",
                role: "Trademark Attorney",
                bio: "Over 3 years of experience in intellectual property law and trademark registration.",
                imgUrl: "/rupen.jpg",
                delay: 600
              }
            ].map((member, index) => (
              <div 
                key={index} 
                className="group relative overflow-hidden backdrop-blur-sm bg-white/90 rounded-2xl shadow-xl border border-white/80 p-8 transition-all duration-500 hover:shadow-2xl hover:translate-y-[-5px] opacity-0 animate-fade-in-slide max-w-md"
                style={{ animationDelay: `${member.delay}ms`, animationFillMode: "forwards" }}
              >  
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-blue-300/20 to-blue-500/10 rounded-full blur-2xl transform group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-orange-300/20 to-orange-500/10 rounded-full blur-2xl transform group-hover:scale-150 transition-transform duration-700"></div>
                
                <div className="flex flex-col items-center text-center relative z-10">
                  <div className="relative mb-6 group-hover:scale-105 transition-all duration-500">
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-300 to-orange-400 blur-md opacity-0 group-hover:opacity-30 transition-opacity duration-500"></div>
                    <div className="h-28 w-28 rounded-full ring-4 ring-white shadow-lg overflow-hidden">
                      <Image 
                        src={member.imgUrl} 
                        alt={member.name}
                        width={112}
                        height={112}
                        className="h-full w-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-blue-950 mb-1 group-hover:text-blue-800 transition-colors duration-300">{member.name}</h3>
                  <div className="px-4 py-1.5 bg-gradient-to-r from-orange-100 to-orange-200 rounded-full mb-4">
                    <p className="text-sm text-orange-600 font-medium">{member.role}</p>
                  </div>
                  
                  <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">{member.bio}</p>
                  
                  <div className="mt-6 pt-5 border-t border-gray-100 w-full">
                    <a 
                      href="#" 
                      className="inline-flex items-center px-5 py-2.5 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 text-white font-medium text-sm hover:from-blue-600 hover:to-blue-700 transition-all duration-300 shadow-md hover:shadow-lg group"
                    >
                      <span>View Profile</span>
                      <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="text-center mb-12 opacity-0 animate-fade-in"
            style={{ animationDelay: "700ms", animationFillMode: "forwards" }}
          >
            <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
              <div className="text-sm font-semibold text-orange-500 flex items-center gap-2">
                <Heart size={18} />
                Our Principles
              </div>
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
            </div>
            
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-blue-950">
              Our <span className="relative inline-block">
                Values
                <span className="absolute -bottom-1 left-0 w-full h-2 bg-orange-300/20 rounded-full"></span>
              </span>
            </h2>
            
            <p className="text-gray-600 max-w-3xl mx-auto">
              The core principles that guide our service and commitment to clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: <Award className="text-orange-500" size={36} />,
                title: "Excellence",
                description: "We strive for excellence in everything we do, providing the highest quality service to our clients.",
                delay: 800
              },
              {
                icon: <Heart className="text-orange-500" size={36} />,
                title: "Integrity",
                description: "We operate with honesty, transparency, and ethical practices in all our business dealings.",
                delay: 900
              },
              {
                icon: <Users className="text-orange-500" size={36} />,
                title: "Client Focus",
                description: "We put our clients' needs first, developing solutions tailored to their specific requirements.",
                delay: 1000
              },
              {
                icon: <Lightbulb className="text-orange-500" size={36} />,
                title: "Innovation",
                description: "We stay at the forefront of trademark law and technology to provide innovative solutions.",
                delay: 1100
              }
            ].map((value, index) => (
              <div 
                key={index} 
                className="group flex flex-col items-center text-center p-5 md:p-6 backdrop-blur-sm bg-white/80 rounded-2xl shadow-lg border border-white/80 hover:shadow-xl transition-all duration-300 opacity-0 animate-fade-in-slide hover:translate-y-[-5px]"
                style={{ animationDelay: `${value.delay}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-50 to-orange-100/80 mb-5 shadow-sm group-hover:shadow transition-all duration-300">
                  {value.icon}
                </div>
                <h3 className="text-lg md:text-xl font-bold text-blue-950 mb-3 group-hover:text-blue-800 transition-colors duration-300">{value.title}</h3>
                <p className="text-gray-600 text-sm md:text-base group-hover:text-gray-700 transition-colors duration-300">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl relative overflow-hidden opacity-0 animate-fade-in"
            style={{ animationDelay: "1200ms", animationFillMode: "forwards" }}
          >
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute bottom-0 left-0 bg-gradient-to-tr from-blue-800/20 to-transparent w-full h-full"></div>
              <div className="absolute -top-[250px] -right-[150px] w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute -bottom-[250px] -left-[150px] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:40px_40px] opacity-[0.03]"></div>
            </div>
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Ready to Protect Your Brand?</h2>
              <p className="text-blue-100/90 mb-6 md:mb-8 text-base md:text-lg">
                Start your trademark registration journey today and secure your intellectual property rights.
              </p>
              <a href="/contact" className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-medium px-6 md:px-8 py-2.5 md:py-3 rounded-full shadow-lg shadow-orange-500/20 hover:shadow-orange-500/30 transition-all duration-300 group">
                <span>Get Started Now</span>
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1 duration-300" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
} 

export default About;