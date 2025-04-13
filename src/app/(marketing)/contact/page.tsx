"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Headset, MapPinHouse, Phone, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
const Map = dynamic(() => import("../_components/map"), { ssr: false });

interface FormState {
  name: string;
  email: string;
  phone: string;
  query: string;
}

const Contact = () => {
  const [formState, setFormState] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    query: ""
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const whatsappNumber = "+919978880704";
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const message = `
*New Inquiry from Website*
--------------------------
*Name:* ${formState.name}
*Email:* ${formState.email}
*Phone:* ${formState.phone}
*Query:* ${formState.query}
`;
    
    const encodedMessage = encodeURIComponent(message);
    
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      
      window.open(whatsappUrl, "_blank");
      
      setTimeout(() => {
        setIsSubmitted(false);
        setFormState({
          name: "",
          email: "",
          phone: "",
          query: ""
        });
      }, 5000);
    }, 1000);
  };

  return (
    <div className="relative bg-gradient-to-b from-white to-blue-50/50 overflow-hidden pt-10 md:pt-16 pb-16 md:pb-24">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8 mb-12 md:mb-16 text-center relative">
        <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
          <Headset size={18} strokeWidth={2.5} />
          <div className="text-sm font-bold uppercase tracking-wider">Let&apos;s Talk</div>
        </div>
        <h1 className="text-3xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight">
          Get in Touch with Us
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
          Have questions about trademark registration? Our team is here to help you with the process.
        </p>
      </div>
      
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">
          <div className="lg:col-span-5 opacity-0 animate-fade-in" style={{ animationDelay: "200ms", animationFillMode: "forwards" }}>
            <div className="backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white p-6 md:p-8 relative overflow-hidden group">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-40 h-40 bg-orange-300/10 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
              <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-40 h-40 bg-blue-400/10 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-700"></div>
              
              <div className="relative">
                <h2 className="text-2xl font-bold text-blue-950 mb-6 tracking-tight">
                  Send Us A Message
                </h2>
                
                {isSubmitted ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                      <CheckCircle2 className="text-green-600 w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold text-blue-950 mb-2">Thank You!</h3>
                    <p className="text-gray-600 mb-6">Your message has been sent successfully. We&apos;ll get back to you soon.</p>
                    <Button 
                      onClick={() => setIsSubmitted(false)}
                      className="rounded-full bg-blue-50 text-blue-950 hover:bg-blue-100 border-none"
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm font-medium text-gray-700">Full Name</label>
                      <div className="relative">
                        <input 
                          type="text" 
                          id="name"
                          name="name"
                          value={formState.name}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none transition-all" 
                          placeholder="Your name" 
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/0 opacity-0 focus-within:opacity-5 rounded-xl pointer-events-none transition-opacity"></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                      <div className="relative">
                        <input 
                          type="email" 
                          id="email"
                          name="email"
                          value={formState.email}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none transition-all" 
                          placeholder="you@example.com" 
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/0 opacity-0 focus-within:opacity-5 rounded-xl pointer-events-none transition-opacity"></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone Number</label>
                      <div className="relative">
                        <input 
                          type="tel" 
                          id="phone"
                          name="phone"
                          value={formState.phone}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none transition-all" 
                          placeholder="+91 91111111111" 
                          required
                        />
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/0 opacity-0 focus-within:opacity-5 rounded-xl pointer-events-none transition-opacity"></div>
                      </div>
                    </div>
                    
                    <div className="space-y-1.5">
                      <label htmlFor="query" className="text-sm font-medium text-gray-700">Your Query</label>
                      <div className="relative">
                        <textarea 
                          id="query"
                          name="query"
                          value={formState.query}
                          onChange={handleInputChange}
                          rows={4} 
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white/80 focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none transition-all" 
                          placeholder="How can we help you?" 
                          required
                        ></textarea>
                        <div className="absolute inset-0 bg-gradient-to-r from-orange-400/0 to-orange-400/0 opacity-0 focus-within:opacity-5 rounded-xl pointer-events-none transition-opacity"></div>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-blue-900 to-blue-950 hover:shadow-lg hover:shadow-blue-900/20 group transition-all duration-300 py-6"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <div className="flex items-center gap-2">
                          <div className="h-4 w-4 border-2 border-white/40 border-t-white/80 rounded-full animate-spin"></div>
                          <span>Sending...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <MessageCircle size={18} className="transition-transform group-hover:translate-x-1 duration-300" />
                          <span>SEND VIA WHATSAPP</span>
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </div>
            </div>
          </div>
          
          <div className="lg:col-span-7 flex flex-col gap-6 opacity-0 animate-fade-in" style={{ animationDelay: "400ms", animationFillMode: "forwards" }}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
              {[
                {
                  icon: <Phone className="text-orange-500" size={22} />,
                  title: "Call Us",
                  detail: "+91 9978880704",
                  cta: "Call now",
                  href: "tel:+919978880704"
                },
                {
                  icon: <MessageCircle className="text-orange-500" size={22} />,
                  title: "WhatsApp",
                  detail: "+91 9978880704",
                  cta: "Chat now",
                  href: `https://wa.me/919978880704`
                },
                {
                  icon: <MapPinHouse className="text-orange-500" size={22} />,
                  title: "Visit Us",
                  detail: "315, Polaris Mall, Canal BRTS Road, Surat",
                  cta: "Get directions",
                  href: `https://www.google.com/maps/dir/?api=1&destination=21.170240,72.831062`
                }
              ].map((item, i) => (
                <div 
                  key={i}
                  className="transform transition-all duration-300 opacity-0 animate-fade-in-slide"
                  style={{ animationDelay: `${500 + i * 150}ms`, animationFillMode: "forwards" }}
                >
                  <a 
                    href={item.href}
                    className="group h-full flex flex-col backdrop-blur-sm bg-white/80 rounded-3xl shadow-lg border border-white p-6 hover:bg-gradient-to-br hover:from-orange-50 hover:to-orange-100/90 hover:border-orange-200/50 transition-all duration-300 relative overflow-hidden"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-orange-300/10 rounded-full blur-xl"></div>
                      <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-orange-400/5 rounded-full blur-xl"></div>
                    </div>
                    
                    <div className="w-12 h-12 mb-4 rounded-xl bg-white shadow-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300 relative">
                      {item.icon}
                      <div className="absolute inset-0 bg-orange-300/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    </div>
                    
                    <h3 className="text-lg font-bold text-blue-950 mb-1">{item.title}</h3>
                    <p className="text-gray-600 mb-4 grow">{item.detail}</p>
                    
                    <div className="flex items-center text-sm text-orange-500 font-medium">
                      <span>{item.cta}</span>
                      <ArrowRight size={14} className="ml-1.5 transform group-hover:translate-x-1 transition-transform duration-300" />
                    </div>
                  </a>
                </div>
              ))}
            </div>
            
            <div className="opacity-0 animate-fade-in-slide" style={{ animationDelay: "950ms", animationFillMode: "forwards" }}>
              <Map />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;