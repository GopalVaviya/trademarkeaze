import Skeleton from "../../_components/ui/skeleton";

const ClientSkeleton = () => {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-blue-50 via-blue-50 to-white">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03]"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative">
        {/* Section header skeleton */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-3 mb-5 bg-white/50 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
            <Skeleton className="h-5 w-32 bg-orange-300/20 rounded-md" />
            <div className="h-[1px] w-5 bg-orange-400/50"></div>
          </div>
          <div className="relative">
            <Skeleton className="h-12 w-64 mx-auto mb-6 rounded-lg bg-blue-950/10" />
            <div className="absolute -bottom-1 left-1/3 right-1/3 h-2">
              <div className="h-full w-full bg-orange-300/10 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Client logo grid skeleton */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 md:gap-8">
          {[...Array(12)].map((_, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md p-4 group relative overflow-hidden backdrop-blur-sm"
            >
              {/* Shimmer effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_2s_infinite]"></div>
              
              {/* Logo placeholder */}
              <div className="relative h-32 flex items-center justify-center">
                <Skeleton className="w-full h-24 rounded-md bg-blue-100/50" />
              </div>

              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/10 via-transparent to-orange-50/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-100/20 to-orange-100/20 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500 -z-10"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClientSkeleton;
