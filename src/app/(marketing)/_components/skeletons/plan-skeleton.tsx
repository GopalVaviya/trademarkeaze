import Skeleton from "../../_components/ui/skeleton";

const PlanSkeleton = () => {
  return (
    <div className="bg-gradient-to-b from-[#0b1a2d] to-[#091524] min-h-screen text-white py-16 px-4">
      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:50px_50px] opacity-[0.03]"></div>
        <div className="absolute top-[10%] right-[20%] w-72 h-72 bg-[#e1af7e]/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-[#e1af7e]/5 rounded-full blur-[120px]"></div>
      </div>

      {/* Plan Type Selector Skeleton */}
      <div className="flex flex-wrap justify-center items-center gap-4 mb-12">
        <div className="w-full text-center mb-6">
          <Skeleton className="h-9 w-64 mx-auto mb-2 bg-[#e1af7e]/20" />
          <Skeleton className="h-1 w-24 mx-auto bg-[#e1af7e]/20 rounded-full" />
        </div>
        {[...Array(3)].map((_, i) => (
          <Skeleton 
            key={i}
            className="h-10 w-40 rounded-full bg-[#e1af7e]/20"
          />
        ))}
      </div>
      
      {/* Plans Grid Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto px-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className={`rounded-xl pt-20 pb-20 border p-6 text-center relative transition-all duration-300
              ${i === 1 
                ? 'bg-[#132c48] border-[#e1af7e] shadow-xl shadow-[#e1af7e]/10' 
                : 'bg-[#0f243e] border-[#2d3e52]'
              }`}
          >
            {/* Popular/Value Badge Skeleton */}
            {(i === 1 || i === 2) && (
              <div className="absolute top-2 right-4">
                <Skeleton className="h-5 w-32 bg-[#e1af7e]/20 rounded-md" />
              </div>
            )}

            {/* Plan Name Skeleton */}
            <Skeleton className="h-8 w-32 mx-auto mb-4 bg-[#e1af7e]/20" />
            
            {/* Price Skeleton */}
            <Skeleton className="h-12 w-40 mx-auto mb-6 bg-[#e1af7e]/20" />
            
            {/* Benefits Badge Skeleton */}
            {(i === 1 || i === 2) && (
              <Skeleton className="h-6 w-48 mx-auto mb-8 bg-[#e1af7e]/20" />
            )}
            
            {/* Features List Skeleton */}
            <div className="space-y-4 mt-8">
              {[...Array(8)].map((_, j) => (
                <div key={j} className="flex items-center gap-5 mb-4 px-3">
                  <Skeleton className="h-6 w-6 rounded-full bg-[#e1af7e]/20" />
                  <Skeleton className="h-6 flex-1 bg-[#e1af7e]/20" />
                  {/* Worth Badge Skeleton - show for some features */}
                  {j >= 5 && (
                    <Skeleton className="h-6 w-24 rounded-md bg-[#e1af7e]/20" />
                  )}
                </div>
              ))}
            </div>

            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#e1af7e]/[0.02] to-transparent opacity-50"></div>
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#e1af7e]/20 to-[#e1af7e]/20 opacity-20 blur-2xl -z-10"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlanSkeleton;
