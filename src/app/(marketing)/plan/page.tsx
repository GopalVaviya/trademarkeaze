"use client";

// import { useEffect, useState } from "react";
import Plans from "../_components/plans";
// import ServicesSkeleton from "../_components/skeletons/services-skeleton";
// import { Suspense } from "react";

const Plan = () => {
  // const [isMounted, setIsMounted] = useState(false);
  
  // useEffect(() => {
  //   setIsMounted(true);
  // }, []);
  
  // if (!isMounted) {
  //   return <ServicesSkeleton />;
  // }
  
  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-blue-50/80 via-white/90 to-blue-50/80">
      {/* <Suspense fallback={<ServicesSkeleton />}> */}
        <Plans />
      {/* </Suspense> */}
    </div>
  );
};

export default Plan;