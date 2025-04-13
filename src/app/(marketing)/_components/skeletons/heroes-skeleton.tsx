import Skeleton from "../../_components/ui/skeleton";

const HeroesSkeleton = () => {
  return (
    <div className="relative min-h-[100svh] bg-gradient-to-br from-[#051b30] via-[#092942] to-[#0e3d63] text-blue-300 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:50px_50px] opacity-20"></div>
        <div className="absolute top-[10%] right-[20%] w-72 h-72 bg-[#e1af7e]/5 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[20%] left-[10%] w-96 h-96 bg-[#e1af7e]/5 rounded-full blur-[120px]"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 md:px-6 xl:px-8 py-16 md:py-24">
        <div className="relative w-full max-w-7xl mx-auto overflow-hidden rounded-[2.5rem] backdrop-blur-sm bg-white/[0.02] shadow-[0_0_40px_rgba(0,0,0,0.2)] border border-white/10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-4 p-6 sm:p-8 md:p-12 lg:p-16">
            <div className="flex flex-col gap-8 flex-1 max-w-2xl text-center lg:text-left">
              <div className="inline-flex mx-auto lg:mx-0 gap-3 items-center bg-white/10 backdrop-blur-md rounded-full px-4 sm:px-6 py-2.5 shadow-lg border border-white/20">
                <Skeleton className="h-6 w-6 rounded-full bg-white/20" />
                <Skeleton className="h-6 w-48 rounded-md bg-white/20" />
              </div>

              <div className="space-y-4">
                <Skeleton className="h-14 sm:h-16 md:h-20 w-[90%] mx-auto lg:mx-0 rounded-md bg-white/20" />
                <Skeleton className="h-14 sm:h-16 md:h-20 w-[95%] mx-auto lg:mx-0 rounded-md bg-white/20" />
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <Skeleton className="h-6 w-full max-w-lg mx-auto lg:mx-0 rounded-md bg-white/20" />
                  <Skeleton className="h-6 w-[80%] max-w-md mx-auto lg:mx-0 rounded-md bg-white/20" />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mt-8">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 shadow-sm">
                      <Skeleton className="h-8 w-8 rounded-lg bg-white/20" />
                      <Skeleton className="h-5 w-32 rounded-md bg-white/20" />
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-6 items-center justify-center lg:justify-start mt-4">
                <Skeleton className="h-14 w-full sm:w-44 rounded-full bg-white/20" />
                <div className="flex gap-4 justify-center items-center">
                  <Skeleton className="h-10 w-10 rounded-full bg-white/20" />
                  <Skeleton className="h-6 w-32 rounded-md bg-white/20" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0 mt-8">
                {[...Array(2)].map((_, i) => (
                  <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 shadow-md">
                    <Skeleton className="h-10 w-10 rounded-full bg-white/20" />
                    <Skeleton className="h-8 w-16 rounded-md bg-white/20 mt-2" />
                    <Skeleton className="h-5 w-20 rounded-md bg-white/20" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex-1 w-full max-w-xl mx-auto lg:mx-0">
              <div className="relative p-2 rounded-[2rem] bg-gradient-to-br from-[#e1af7e]/20 to-transparent backdrop-blur-md border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                <Skeleton className="w-full aspect-square rounded-[1.8rem] bg-white/20" />
                
                <div className="absolute -top-6 -right-6">
                  <Skeleton className="h-14 w-14 rounded-full bg-white/30" />
                </div>
                <div className="absolute -bottom-6 -left-6">
                  <Skeleton className="h-14 w-14 rounded-full bg-white/30" />
                </div>
                
                <div className="absolute bottom-6 right-6 left-6 p-4 rounded-xl backdrop-blur-md bg-black/40 border border-white/10 shadow-lg">
                  <div className="flex items-center gap-3">
                    <Skeleton className="h-9 w-9 rounded-lg bg-white/20" />
                    <div>
                      <Skeleton className="h-4 w-32 rounded-md bg-white/20 mb-2" />
                      <Skeleton className="h-3 w-40 rounded-md bg-white/20" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroesSkeleton; 	