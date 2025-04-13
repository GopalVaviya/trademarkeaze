"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Search, HelpCircle, MessageCircle, ChevronRight } from "lucide-react";
import { FaqSkeleton } from "../_components/skeletons/faq-skeleton";

const faqs = [
  {
    question: "What is a trademark?",
    answer: "A trademark is a symbol, word, or phrase that legally represents a company or product. Trademarks are used to distinguish your goods or services from those of your competitors and can include logos, brand names, and slogans."
  },
  {
    question: "Why should I register my trademark?",
    answer: "Registering your trademark provides legal protection and exclusive rights to use the mark in connection with your goods or services. It helps prevent others from using similar marks that could confuse consumers, establishes nationwide priority, and provides a legal presumption of ownership."
  },
  {
    question: "How long does the trademark registration process take?",
    answer: "The trademark registration process typically takes 8-12 months from filing to registration if there are no complications. This timeline can vary based on factors such as examination issues, oppositions, or office actions that may require a response."
  },
  {
    question: "What's the difference between TM, SM, and ® symbols?",
    answer: "The TM symbol (™) indicates an unregistered trademark for goods. The SM symbol (℠) indicates an unregistered service mark for services. The registered symbol (®) can only be used after the USPTO has officially registered your trademark, not while an application is pending."
  },
  {
    question: "How long does trademark protection last?",
    answer: "In the U.S., a trademark registration can last indefinitely as long as you continue to use the mark in commerce and file the required maintenance documents. You must file a Declaration of Continued Use between the 5th and 6th year after registration, and then every 10 years thereafter."
  },
  {
    question: "Do I need a trademark search before applying?",
    answer: "Yes, a comprehensive trademark search is highly recommended before filing an application. It helps identify potential conflicts with existing trademarks that could prevent your mark from being registered or result in a potential infringement claim against you."
  },
  {
    question: "Can I register a trademark internationally?",
    answer: "Yes, there are several options for international trademark protection. You can file individual applications in each country, use the Madrid Protocol to file in multiple countries with a single application, or file a Community Trademark for protection throughout the European Union."
  },
  {
    question: "What's the difference between a trademark and a copyright?",
    answer: "Trademarks protect brand identifiers such as logos, names, and slogans that distinguish goods or services. Copyrights protect original works of authorship such as books, music, art, or software. Patents protect inventions and functional product designs."
  },
  {
    question: "Can I trademark a business name?",
    answer: "Yes, you can trademark a business name if you use it to identify and distinguish your goods or services. However, registering a business name with your state (often called a 'DBA' or trade name) is not the same as trademark registration and doesn't provide the same legal protections."
  },
  {
    question: "What happens if someone infringes on my trademark?",
    answer: "If someone infringes on your registered trademark, you have legal grounds to take action. This typically begins with sending a cease and desist letter, and if necessary, can escalate to filing a lawsuit for trademark infringement where you may be entitled to injunctive relief and monetary damages."
  }
];

const Faq = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMounted, setIsMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    setIsMounted(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  const filteredFaqs = faqs.filter(
    faq => 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!isMounted) return null;
  if (isLoading) return <FaqSkeleton />;

  return (
    <div className="w-full overflow-x-hidden">

      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
        
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center relative z-10 opacity-0 animate-fade-in" style={{ animationDelay: "100ms", animationFillMode: "forwards" }}>
          <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
            <HelpCircle size={18} strokeWidth={2.5} />
            <div className="text-sm font-bold uppercase tracking-wider">FAQ</div>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg mb-10">
            Find answers to common questions about trademark registration and protection.
          </p>
          
          <div className="max-w-md mx-auto relative opacity-0 animate-fade-in" style={{ animationDelay: "300ms", animationFillMode: "forwards" }}>
            <div className="relative">
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-5 py-3 pl-12 rounded-full border border-gray-200 bg-white focus:border-orange-400 focus:ring focus:ring-orange-300/20 focus:outline-none shadow-sm"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-10 md:py-16">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="max-w-3xl mx-auto opacity-0 animate-fade-in" style={{ animationDelay: "500ms", animationFillMode: "forwards" }}>
            {filteredFaqs.length === 0 ? (
              <div className="text-center py-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-orange-50 mb-4">
                  <Search className="text-orange-500" size={24} />
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-2">No results found</h3>
                <p className="text-gray-600 mb-6">We couldn&apos;t find any FAQs matching your search</p>
                <Button 
                  onClick={() => setSearchQuery("")}
                  className="rounded-full bg-blue-50 text-blue-950 hover:bg-blue-100 border-none"
                >
                  Clear Search
                </Button>
              </div>
            ) : (
              <Accordion type="single" collapsible className="w-full">
                {filteredFaqs.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="opacity-0 animate-fade-in-slide border border-gray-100 mb-4 rounded-xl backdrop-blur-sm bg-white/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden"
                    style={{ animationDelay: `${600 + index * 100}ms`, animationFillMode: "forwards" }}
                  >
                    <AccordionTrigger className="text-left font-medium px-6 py-4 text-blue-950 hover:no-underline hover:bg-blue-50/50 data-[state=open]:bg-blue-50/50 data-[state=open]:text-blue-900">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pt-2 pb-6">
                      <div className="border-l-2 border-orange-300 pl-4">
                        <p className="text-gray-600">{faq.answer}</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}
          </div>
        </div>
      </section>
      
      <section className="py-10 md:py-16 bg-gradient-to-b from-white to-blue-50/50">
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="text-center mb-12 opacity-0 animate-fade-in" style={{ animationDelay: "700ms", animationFillMode: "forwards" }}>
            <div className="inline-flex items-center gap-2 text-orange-500 mb-3 bg-orange-50 py-1.5 px-4 rounded-full">
              <HelpCircle size={18} />
              <div className="text-sm font-semibold">Browse by Topic</div>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-4 text-blue-950">Common FAQ Categories</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Browse our most frequently asked questions by category
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: <HelpCircle className="text-orange-500" size={24} />,
                title: "Trademark Basics",
                description: "Learn the fundamentals of trademark protection and registration.",
                delay: 800
              },
              {
                icon: <Search className="text-orange-500" size={24} />,
                title: "Registration Process",
                description: "Understand the steps to register your trademark successfully.",
                delay: 900
              },
              {
                icon: <MessageCircle className="text-orange-500" size={24} />,
                title: "Legal Protection",
                description: "How to maintain and enforce your trademark rights.",
                delay: 1000
              }
            ].map((category, index) => (
              <div 
                key={index} 
                className="flex flex-col p-6 backdrop-blur-sm bg-white/80 rounded-2xl shadow-lg border border-white hover:shadow-xl transition-all duration-300 opacity-0 animate-fade-in-slide"
                style={{ animationDelay: `${category.delay}ms`, animationFillMode: "forwards" }}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-orange-50 mb-4">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold text-blue-950 mb-2">{category.title}</h3>
                <p className="text-gray-600 mb-4 grow">{category.description}</p>
                
                <div className="mt-2 pt-4 border-t border-gray-100">
                  <a href="#" className="inline-flex items-center text-sm text-blue-600 hover:text-blue-800 font-medium transition-colors">
                    <span>View all questions</span>
                    <ChevronRight size={16} className="ml-1.5 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16 opacity-0 animate-fade-in" style={{ animationDelay: "1200ms", animationFillMode: "forwards" }}>
        <div className="container px-4 sm:px-6 lg:px-8 mx-auto">
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute bottom-0 left-0 bg-gradient-to-tr from-blue-800/20 to-transparent w-full h-full"></div>
              <div className="absolute -top-[250px] -right-[150px] w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute -bottom-[250px] -left-[150px] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:40px_40px] opacity-[0.03]"></div>
            </div>
            
            <div className="relative z-10 text-center max-w-3xl mx-auto">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Still have questions?</h2>
              <p className="text-blue-100/90 mb-6 md:mb-8 text-base md:text-lg">
                Our trademark experts are ready to help you with your specific needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild className="bg-white text-blue-950 hover:bg-blue-50 shadow-lg px-6 md:px-8 py-2.5 md:py-3 rounded-full">
                  <Link href="/contact">Contact Our Team</Link>
                </Button>
                <Button asChild variant="outline" className="bg-transparent border-white/20 text-white hover:bg-white/10 px-6 md:px-8 py-2.5 md:py-3 rounded-full">
                  <Link href="/services">Explore Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Faq;