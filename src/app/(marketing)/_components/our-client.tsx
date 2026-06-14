"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ClientSkeleton from "./skeletons/client-skeleton";

const ClientSlider = ({ images }: { images: string[] }) => {
  const duplicatedImages = [...images, ...images];

  return (
    <div className="relative overflow-hidden">
      <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
        {duplicatedImages.map((image, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-[160px] sm:w-[180px] md:w-[220px] mx-4 bg-white rounded-lg shadow-md p-4"
          >
            <div className="relative h-24 md:h-28">
              <Image
                src={image}
                alt={`Client ${index + 1}`}
                fill
                className="object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const OurClient = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const clientImages = Array.from(
    { length: 46 },
    (_, i) => `/client/client${i + 1}.jpeg`
  );

  const firstHalf = clientImages.slice(0, 23);
  const secondHalf = clientImages.slice(23);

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
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-blue-950">
            Trusted by <span className="text-orange-400">Leading Brands</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
            We proudly collaborate with startups and enterprises worldwide.
          </p>
        </div>

        {/* Slider 1 */}
        <ClientSlider images={firstHalf} />

        {/* Slider 2 */}
        <div className="mt-6">
          <ClientSlider images={secondHalf} />
        </div>

      </div>
    </section>
  );
};

export default OurClient;
