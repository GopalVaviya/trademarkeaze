"use client";

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CircleCheck, CircleX } from 'lucide-react';
import PlanSkeleton from './skeletons/plan-skeleton';

type Feature = {
  name: string;
  worth?: string;
  included: boolean;
};

type Plan = {
  name: string;
  price: string;
  benefits?: string;
  features: Feature[];
  highlight: boolean;
};

type PlanCategory = 'proprietorship' | 'partnership' | 'privateLimited';

type AllPlans = {
  [key in PlanCategory]: Plan[];
};

const allPlans: AllPlans = {
  proprietorship: [
    {
      name: 'BASIC',
      price: '6,500',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: false },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: false },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: false },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: false,
    },
    {
      name: 'PREMIUM',
      price: '8,500',
      benefits: 'BENEFITS OF ₹5000/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: true,
    },
    {
      name: 'ELITE',
      price: '11,500',
      benefits: 'BENEFITS OF ₹9500/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: true },
      ],
      highlight: false,
    },
  ],
  partnership: [
    {
      name: 'BASIC',
      price: '7,500',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: false },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: false },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: false },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: false,
    },
    {
      name: 'PREMIUM',
      price: '9,500',
      benefits: 'BENEFITS OF ₹5000/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: true,
    },
    {
      name: 'ELITE',
      price: '12,500',
      benefits: 'BENEFITS OF ₹9500/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: true },
      ],
      highlight: false,
    },
  ],
  privateLimited: [
    {
      name: 'BASIC',
      price: '8,500',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: false },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: false },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: false },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: false,
    },
    {
      name: 'PREMIUM',
      price: '10,500',
      benefits: 'BENEFITS OF ₹5000/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: false },
      ],
      highlight: true,
    },
    {
      name: 'ELITE',
      price: '13,500',
      benefits: 'BENEFITS OF ₹9500/-',
      features: [
        { name: 'Government Fees', included: true },
        { name: 'Power Of Attorney', included: true },
        { name: 'TM Filing', included: true },
        { name: 'TM Tracing', included: true },
        { name: 'Application Update', included: true },
        { name: 'Backdate Process', worth: "WORTH 2000/-", included: true },
        { name: 'Objection Reply', worth: "WORTH 3000/-", included: true },
        { name: 'All Hearing', worth: "WORTH 4500/-", included: true },
      ],
      highlight: false,
    },
  ],
};

const Plans = () => {
  const [selectedType, setSelectedType] = useState<PlanCategory>('proprietorship');
  const [isLoading, setIsLoading] = useState(true);
  const plans = allPlans[selectedType];

  const planLabels: Record<PlanCategory, string> = {
    proprietorship: 'Proprietorship',
    privateLimited: 'Private Ltd/Ngo/Trust/Public Limited',
    partnership: 'partnershil/llp',
  };

  // Simulate loading
  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, [selectedType]);

  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes shine {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      .animate-shine {
        animation: shine 2s infinite;
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  if (isLoading) {
    return <PlanSkeleton />;
  }

  return (
    <div className="bg-gradient-to-b from-[#0b1a2d] to-[#091524] min-h-screen text-white py-16 px-4">
      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:50px_50px] opacity-[0.03]"></div>
        <div className="absolute top-[10%] right-[20%] w-72 h-72 bg-[#e1af7e]/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-[#e1af7e]/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Plan Type Selector */}
      <div className="relative">
        <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
          <div className="w-full text-center mb-6">
            <h2 className="text-2xl font-bold text-[#e1af7e] mb-2">Select your firm type</h2>
            <div className="w-24 h-1 bg-[#e1af7e]/20 mx-auto rounded-full"></div>
          </div>
          {(Object.keys(planLabels) as PlanCategory[]).map((type) => (
            <motion.button
              key={type}
              onClick={() => setSelectedType(type)}
              className={`cursor-pointer uppercase px-6 py-2 rounded-full text-sm font-semibold border transition-all duration-300 tracking-wide
                ${selectedType === type
                  ? 'bg-[#e1af7e] text-black shadow-lg'
                  : 'border-[#e1af7e] text-[#e1af7e] hover:bg-[#e1af7e]/10'}
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {planLabels[type]}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-4">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 + index * 0.1 }}
            className={`group cursor-pointer rounded-xl pt-20 pb-20 border p-6 text-center relative transition-all duration-500 hover:transform hover:-translate-y-2 overflow-hidden
              ${plan.highlight
                ? 'bg-[#132c48] border-[#e1af7e] shadow-xl shadow-[#e1af7e]/10'
                : 'bg-[#0f243e] border-[#2d3e52] hover:border-[#e1af7e] hover:border-2 hover:shadow-lg hover:shadow-[#e1af7e]/5'}
            `}
          >
            {/* Shine effect */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 pointer-events-none">
              <div className="absolute inset-[-100%] w-[400%] h-[200%] bg-gradient-to-r from-transparent via-[#e1af7e]/10 to-transparent group-hover:animate-shine pointer-events-none"></div>
            </div>

            {/* Background effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#e1af7e]/[0.03] to-transparent opacity-0 transition-opacity duration-500 pointer-events-none"></div>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#e1af7e]/30 to-[#e1af7e]/30 opacity-0 blur-2xl transition-opacity duration-500 -z-10 pointer-events-none"></div>

            {plan.highlight && (
              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-2 right-4 text font-medium text-[#e1af7e] tracking-wider"
              >
                MOST POPULAR
              </motion.span>
            )}
            {index === 2 && (
              <motion.span
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute top-2 right-4 text font-medium text-[#e1af7e] tracking-wider"
              >
                VALUE FOR MONEY
              </motion.span>
            )}

            <motion.h3
              className="text-xl font-bold mb-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {plan.name}
            </motion.h3>

            <motion.div
              className="text-4xl font-extrabold mb-4 text-[#e1af7e]"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              ₹ {plan.price}/-
            </motion.div>

            {plan.benefits && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xs bg-[#e1af7e] text-black font-bold py-1 px-3 rounded inline-block"
              >
                {plan.benefits}
              </motion.div>
            )}

            <div className="mb-8"></div>

            <ul className="text-sm space-y-3 text-left px-3">
              {plan.features.map((feature, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-5 mb-4 group/feature"
                >
                  <span className={`text-lg transition-colors duration-300 ${feature.included ? 'text-[#e1af7e]' : 'text-[#e1af7e]/50'}`}>
                    {feature.included ? (
                      <CircleCheck className="transform group-hover/feature:scale-110 transition-transform duration-300" size={20} />
                    ) : (
                      <CircleX className="transform group-hover/feature:scale-110 transition-transform duration-300" size={20} />
                    )}
                  </span>
                  <span className={`leading-snug text-base transition-colors duration-300 ${feature.included ? 'text-[#e1af7e]' : 'text-[#e1af7e]/50'}`}>
                    {feature.name}
                  </span>
                  {feature.worth && (
                    <motion.button
                      className="bg-[#e1af7e] text-[#0b1a2d] text-xs px-2 py-0.5 rounded hover:bg-[#e1af7e]/90 transition-colors duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {feature.worth}
                    </motion.button>
                  )}
                </motion.li>
              ))}
            </ul>
            {/* More Details Button */}
            <button
              onClick={() => {
                const message = `I would like to buy your ${planLabels[selectedType]} in ${plan.name} plan`;
                const url = `https://wa.me/919978880704?text=${encodeURIComponent(message)}`;
                window.open(url, '_blank');
              }}

              className="cursor-pointer mt-6 inline-block w-full bg-[#e1af7e] text-[#0b1a2d] font-semibold py-2 rounded-lg shadow hover:bg-[#c98c4a] transition-colors duration-300"
              type="button"
            >
              More Details
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
