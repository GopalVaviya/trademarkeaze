import Skeleton from "../../_components/ui/skeleton";

const ProcessStepSkeleton = () => {
  return (
    <div className="relative">
      {/* Card with glass morphism effect */}
      <div className="rounded-3xl backdrop-blur-sm bg-gradient-to-br from-white/90 via-white/80 to-white/70 shadow-xl border border-white/30 p-6 md:p-8 h-full overflow-hidden">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-blue-400/10 rounded-full blur-xl opacity-30"></div>
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 bg-orange-300/10 rounded-full blur-xl opacity-30"></div>
        <div className="absolute inset-0 bg-grid-white/5 opacity-20"></div>
        
        {/* Image skeleton with enhanced overlay effect */}
        <div className="relative mb-8 rounded-xl overflow-hidden">
          <Skeleton className="w-full h-[220px] md:h-[240px] bg-white/10" />
          
          {/* Overlay effects */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/60 to-blue-800/20 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.05] mix-blend-overlay"></div>
          
          {/* Number badge skeleton */}
          <div className="absolute top-5 right-5">
            <Skeleton className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-300/40 to-orange-400/30 border border-white/20" />
          </div>
          
          {/* Icon badge skeleton */}
          <div className="absolute -bottom-6 left-6">
            <Skeleton className="w-14 h-14 rounded-full bg-white shadow-lg border border-white/60" />
          </div>
        </div>
        
        {/* Content skeleton with enhanced styling */}
        <div className="relative mt-6">
          {/* Title skeleton with underline effect */}
          <div className="relative">
            <Skeleton className="h-8 w-full max-w-[220px] mb-4 bg-white/30" />
            <div className="absolute -bottom-1 left-0 w-12 h-[2px] bg-gradient-to-r from-orange-300/40 to-orange-300/10"></div>
          </div>
          
          {/* Description skeleton */}
          <div className="space-y-2.5 mb-8">
            <Skeleton className="h-4 w-full bg-white/20" />
            <Skeleton className="h-4 w-[92%] bg-white/20" />
            <Skeleton className="h-4 w-[85%] bg-white/20" />
          </div>
          
          {/* Learn more link skeleton */}
          <div className="flex justify-end">
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-20 bg-orange-300/20 rounded-md" />
              <Skeleton className="h-4 w-4 bg-orange-300/20 rounded-full" />
            </div>
          </div>
        </div>
        
        {/* Corner accent */}
        <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[60px] border-r-[60px] border-b-transparent border-r-white/5"></div>
      </div>
    </div>
  );
};

const ProcessSkeleton = () => {
  return (
    <section className="relative py-20 px-6 md:py-28 md:px-12 lg:px-20 bg-gradient-to-br from-blue-50/80 via-white to-blue-50/80 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03]"></div>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300/30 to-transparent"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
        
        <div className="absolute top-1/4 left-1/4 w-2 h-2 rounded-full bg-orange-300/20 animate-pulse"></div>
        <div className="absolute top-3/4 left-3/4 w-2 h-2 rounded-full bg-orange-300/20 animate-pulse delay-700"></div>
        <div className="absolute top-1/2 left-1/3 w-1.5 h-1.5 rounded-full bg-blue-400/20 animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/4 w-1.5 h-1.5 rounded-full bg-blue-400/20 animate-pulse delay-300"></div>
      </div>

      <div className="relative flex flex-col items-center max-w-4xl mx-auto mb-16 md:mb-20">
        <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
          <Skeleton className="h-5 w-32 bg-orange-300/20 rounded-md" />
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
        </div>
        
        <div className="relative mb-8">
          <Skeleton className="h-12 w-full max-w-2xl mb-2 bg-white/30" />
          <div className="flex justify-center mt-4">
            <div className="relative">
              <Skeleton className="h-10 w-48 bg-orange-300/20 rounded-lg" />
              <div className="absolute -bottom-2 left-0 right-0 h-2">
                <div className="h-full w-full bg-gradient-to-r from-orange-300/0 via-orange-300/20 to-orange-300/0 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="w-full max-w-3xl">
          <Skeleton className="h-5 w-full bg-white/20 mb-2" />
          <Skeleton className="h-5 w-[90%] bg-white/20 mx-auto mb-2" />
          <Skeleton className="h-5 w-[80%] bg-white/20 mx-auto" />
        </div>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
        {[...Array(3)].map((_, index) => (
          <ProcessStepSkeleton key={index} />
        ))}
        
        <div className="hidden md:block absolute top-28 left-[5%] right-[5%] h-0.5">
          <div className="h-full w-full bg-gradient-to-r from-transparent via-orange-300/50 to-transparent"></div>
          
          <div className="absolute top-1/2 left-1/3 transform -translate-y-1/2 -translate-x-1/2">
            <div className="relative w-5 h-5 rounded-full bg-orange-300/40 border-2 border-white/60">
              <div className="absolute inset-0 rounded-full bg-orange-300/20 animate-ping" style={{ animationDuration: '3s' }}></div>
            </div>
          </div>
          <div className="absolute top-1/2 right-1/3 transform -translate-y-1/2 translate-x-1/2">
            <div className="relative w-5 h-5 rounded-full bg-orange-300/40 border-2 border-white/60">
              <div className="absolute inset-0 rounded-full bg-orange-300/20 animate-ping" style={{ animationDuration: '3s', animationDelay: '0.5s' }}></div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 text-center">
        <div className="relative inline-block">
          <Skeleton className="h-16 w-56 mx-auto rounded-full bg-gradient-to-r from-blue-900/30 to-blue-950/30 border border-white/10" />
          <div className="absolute inset-0 bg-orange-300/5 rounded-full blur-lg opacity-50"></div>
          
          <div className="absolute inset-0 -z-10 bg-blue-900/10 blur-xl opacity-30 scale-150"></div>
        </div>
      </div>
    </section>
  );
};

export default ProcessSkeleton; 