import Skeleton from "../../_components/ui/skeleton";

const FooterSkeleton = () => {
  return (
    <footer className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-blue-950 text-blue-50 pt-16 lg:pt-24 pb-8 px-6 md:px-12 lg:px-20 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.04]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[180px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-16">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton className="w-12 h-12 rounded-lg bg-white/10" />
              <Skeleton className="h-8 w-40 bg-white/10 rounded-lg" />
            </div>
            
            <div className="space-y-2 my-6">
              <Skeleton className="h-6 w-4/5 bg-white/10 rounded-lg" />
              <Skeleton className="h-6 w-2/3 bg-white/10 rounded-lg" />
            </div>
            
            <div className="flex gap-4 mt-8">
              {[...Array(4)].map((_, i) => (
                <Skeleton 
                  key={i} 
                  className="w-10 h-10 rounded-full bg-blue-800/50 border border-white/10"
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Skeleton className="h-6 w-32 bg-orange-300/20 rounded-lg mb-6" />
            
            <div className="space-y-4">
              {[...Array(6)].map((_, i) => (
                <Skeleton 
                  key={i} 
                  className="h-5 w-full max-w-[140px] bg-white/10 rounded-md" 
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Skeleton className="h-6 w-32 bg-orange-300/20 rounded-lg mb-6" />
            
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton 
                  key={i} 
                  className="h-5 w-full max-w-[160px] bg-white/10 rounded-md" 
                />
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <Skeleton className="h-6 w-40 bg-orange-300/20 rounded-lg mb-6" />
            
            <div className="space-y-5">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex items-start gap-4">
                  <Skeleton className="w-10 h-10 rounded-full bg-blue-800/50 flex-shrink-0" />
                  <div className="space-y-2 flex-grow">
                    <Skeleton className="h-4 w-16 bg-orange-300/20 rounded-md" />
                    <Skeleton className="h-5 w-full max-w-[180px] bg-white/10 rounded-md" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-6 border-t border-blue-800/50">
          <Skeleton className="h-4 w-full md:w-[340px] bg-white/10 rounded-md" />
          <div className="flex gap-6">
            <Skeleton className="h-4 w-24 bg-white/10 rounded-md" />
            <Skeleton className="h-4 w-32 bg-white/10 rounded-md" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterSkeleton; 