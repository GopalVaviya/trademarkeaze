import Skeleton from "../ui/skeleton";

const ServiceCardSkeleton = () => {
  return (
    <div className="h-full overflow-hidden rounded-2xl backdrop-filter backdrop-blur-sm bg-gradient-to-br from-white/95 via-white/90 to-white/80 shadow-xl border border-white/20">
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-40 h-40 bg-blue-400/5 rounded-full blur-xl opacity-30"></div>
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-40 h-40 bg-orange-300/10 rounded-full blur-xl opacity-30"></div>
      
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-orange-300/5 to-transparent"></div>
      
      <div className="relative z-10 flex flex-col h-full p-6 sm:p-8">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-5 w-20 h-20 flex items-center justify-center mb-6 shadow-sm border border-gray-100 relative overflow-hidden mx-auto md:mx-0">
          <Skeleton className="w-10 h-10 rounded-md bg-gray-200/50" />
        </div>
        
        <div className="relative">
          <Skeleton className="h-8 w-full max-w-[200px] mb-4 mx-auto md:mx-0" />
          <div className="h-[2px] w-12 bg-orange-300/20 absolute -bottom-1 left-0 hidden md:block"></div>
        </div>
        
        <div className="space-y-2 mb-8 flex-grow">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-[90%] mx-auto md:mx-0" />
          <Skeleton className="h-4 w-[80%] mx-auto md:mx-0" />
        </div>
        
        <div className="mt-auto flex items-center gap-2 justify-center md:justify-start">
          <Skeleton className="h-5 w-24" />
          <Skeleton className="h-5 w-5 rounded-sm" />
        </div>
      </div>
    </div>
  );
};

const ServicesSkeleton = () => {
  return (
    <section className="relative px-6 py-16 sm:py-20 md:py-24 md:px-10 lg:px-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/80 via-white/90 to-blue-50/80 -z-10"></div>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:30px_30px] opacity-[0.03]"></div>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300/30 to-transparent"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>

      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
            <Skeleton className="h-4 w-32 bg-orange-300/20" />
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
          </div>
          
          <div className="relative">
            <Skeleton className="h-12 w-60 sm:w-72 md:w-80 mb-6" />
            <div className="absolute -bottom-2 left-1/4 right-1/4 h-2">
              <div className="h-full w-full bg-orange-300/10 rounded-full"></div>
            </div>
          </div>
          
          <Skeleton className="h-6 w-full max-w-3xl" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 relative">
          <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-orange-300/20 to-transparent opacity-0 sm:opacity-30 pointer-events-none"></div>
          
          {[...Array(5)].map((_, index) => (
            <div key={index} className={`${index === 4 ? 'lg:col-start-2' : ''}`}>
              <ServiceCardSkeleton />
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-14 md:mt-20">
          <div className="relative inline-flex items-center justify-center px-6 py-4 rounded-full backdrop-blur-sm bg-white/80 shadow-lg border border-white overflow-hidden">
            <Skeleton className="h-6 w-6 rounded-full mr-3 bg-orange-300/20" />
            <Skeleton className="h-6 w-40 bg-blue-950/10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSkeleton; 