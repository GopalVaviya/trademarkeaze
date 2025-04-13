import Skeleton from "../../_components/ui/skeleton";

export const AboutSkeleton = () => {
  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-br from-blue-50/80 via-white/90 to-blue-50/80">
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:30px_30px] opacity-[0.03]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20 text-center">
        <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
          <Skeleton className="h-5 w-24 bg-orange-300/20 rounded-md" />
          <div className="h-[1px] w-5 bg-orange-400/50"></div>
        </div>
        
        <div className="relative">
          <Skeleton className="h-10 sm:h-12 md:h-14 w-3/4 md:w-1/2 mx-auto mb-6 rounded-lg" />
          <div className="absolute -bottom-1 left-1/3 right-1/3 h-2 w-1/3 mx-auto">
            <div className="h-full w-full bg-orange-300/10 rounded-full"></div>
          </div>
        </div>
        
        <Skeleton className="h-5 w-full max-w-2xl mx-auto rounded-md" />
      </div>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center relative">
            <div className="absolute -right-12 top-0 w-24 h-24 bg-orange-300/10 rounded-full blur-xl hidden md:block"></div>
            <div className="absolute -left-12 -bottom-12 w-24 h-24 bg-blue-300/10 rounded-full blur-xl hidden md:block"></div>
            
            <div className="relative py-8 px-4 sm:px-6 md:px-10 backdrop-blur-sm bg-white/80 rounded-3xl shadow-xl border border-white/80">
              <Skeleton className="h-8 sm:h-10 w-48 mx-auto mb-6 rounded-lg" />
              <div className="space-y-3">
                <Skeleton className="h-5 w-full rounded-md" />
                <Skeleton className="h-5 w-full rounded-md" />
                <Skeleton className="h-5 w-full rounded-md" />
                <Skeleton className="h-5 w-3/4 mx-auto rounded-md" />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16 bg-gradient-to-br from-blue-50/50 to-white/80">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
              <Skeleton className="h-5 w-24 bg-orange-300/20 rounded-md" />
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
            </div>
            
            <div className="relative">
              <Skeleton className="h-8 sm:h-10 w-64 mx-auto mb-6 rounded-lg" />
              <div className="absolute -bottom-1 left-1/3 right-1/3 h-2 w-1/3 mx-auto">
                <div className="h-full w-full bg-orange-300/10 rounded-full"></div>
              </div>
            </div>
            
            <Skeleton className="h-5 w-full max-w-xl mx-auto rounded-md" />
          </div>
          
          <div className="flex justify-center">
            <div className="group relative overflow-hidden backdrop-blur-sm bg-white/90 rounded-2xl shadow-xl border border-white/80 p-8 max-w-md">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-blue-300/20 to-blue-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-tr from-orange-300/20 to-orange-500/10 rounded-full blur-2xl"></div>
              
              <div className="flex flex-col items-center text-center relative z-10">
                <div className="relative mb-6">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-300/5 to-orange-400/5 blur-md"></div>
                  <div className="h-28 w-28 rounded-full ring-4 ring-white shadow-lg overflow-hidden">
                    <Skeleton className="h-28 w-28" />
                  </div>
                </div>
                
                <Skeleton className="h-7 w-48 mb-3 rounded-lg" />
                <div className="px-4 py-1.5 bg-gradient-to-r from-orange-100/50 to-orange-200/50 rounded-full mb-4 w-36">
                  <Skeleton className="h-5 w-full rounded-sm bg-orange-300/20" />
                </div>
                
                <Skeleton className="h-4 w-full mb-2 rounded-md" />
                <Skeleton className="h-4 w-5/6 mb-5 rounded-md" />
                
                <div className="mt-6 pt-5 border-t border-gray-100 w-full flex justify-center">
                  <Skeleton className="h-10 w-40 rounded-full bg-blue-500/20" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
              <Skeleton className="h-5 w-24 bg-orange-300/20 rounded-md" />
              <div className="h-[1px] w-5 bg-orange-400/50"></div>
            </div>
            
            <div className="relative">
              <Skeleton className="h-8 sm:h-10 w-48 mx-auto mb-6 rounded-lg" />
              <div className="absolute -bottom-1 left-1/3 right-1/3 h-2 w-1/3 mx-auto">
                <div className="h-full w-full bg-orange-300/10 rounded-full"></div>
              </div>
            </div>
            
            <Skeleton className="h-5 w-full max-w-xl mx-auto rounded-md" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8 max-w-6xl mx-auto">
            {Array(4).fill(0).map((_, index) => (
              <div key={index} className="flex flex-col items-center text-center p-5 md:p-6 backdrop-blur-sm bg-white/80 rounded-2xl shadow-lg border border-white/80 transition-all duration-300">
                <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center rounded-full bg-gradient-to-br from-orange-50 to-orange-100/80 mb-5 shadow-sm">
                  <Skeleton className="h-10 w-10 rounded-md bg-orange-300/20" />
                </div>
                <Skeleton className="h-6 w-36 mb-3 rounded-lg" />
                <Skeleton className="h-4 w-full mb-2 rounded-md" />
                <Skeleton className="h-4 w-5/6 rounded-md" />
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl relative overflow-hidden">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute bottom-0 left-0 bg-gradient-to-tr from-blue-800/20 to-transparent w-full h-full"></div>
              <div className="absolute -top-[250px] -right-[150px] w-[400px] h-[400px] bg-orange-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute -bottom-[250px] -left-[150px] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]"></div>
              <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:40px_40px] opacity-[0.03]"></div>
            </div>
            
            <div className="relative z-10 max-w-3xl mx-auto text-center">
              <Skeleton className="h-8 sm:h-10 w-3/4 mx-auto mb-6 bg-white/20 rounded-lg" />
              <Skeleton className="h-5 w-full mx-auto mb-8 bg-white/20 rounded-md" />
              <div className="inline-block">
                <Skeleton className="h-10 sm:h-12 w-40 sm:w-48 rounded-full bg-gradient-to-r from-orange-500/50 to-orange-600/50" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 