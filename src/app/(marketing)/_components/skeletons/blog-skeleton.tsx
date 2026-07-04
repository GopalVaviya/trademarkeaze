import Skeleton from "../../_components/ui/skeleton";

export const BlogSkeleton = () => {
  return (
    <div className="w-full overflow-x-hidden bg-gradient-to-b from-blue-50/20 via-orange-50/5 to-white/10">
      {/* Header Section Skeleton */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-50/50 to-white pointer-events-none"></div>
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.03] pointer-events-none"></div>
        <div className="absolute -top-[300px] -right-[300px] w-[600px] h-[600px] bg-orange-300/5 rounded-full blur-[180px]"></div>
        <div className="absolute -bottom-[300px] -left-[300px] w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[180px]"></div>

        <div className="container px-4 sm:px-6 lg:px-8 mx-auto text-center relative z-10">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Skeleton className="h-8 w-24 rounded-full" />
          </div>
          <Skeleton className="h-12 w-3/4 md:w-1/3 mx-auto mb-4" />
          <Skeleton className="h-5 w-full max-w-lg mx-auto" />
        </div>
      </section>

      {/* Grid Cards Section Skeleton */}
      <section className="container px-4 sm:px-6 lg:px-8 mx-auto pb-16 md:pb-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {Array(4).fill(0).map((_, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/70 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-white/60 overflow-hidden flex flex-col h-full"
            >
              {/* Decorative gradient banner skeleton */}
              <div className="h-4 bg-gray-150 animate-pulse" />

              {/* Card Body Skeleton */}
              <div className="p-6 md:p-8 flex flex-col flex-grow">
                {/* Metadata Line */}
                <div className="flex items-center gap-3 mb-4">
                  <Skeleton className="h-6 w-28 rounded-full" />
                </div>
                
                <Skeleton className="h-8 w-3/4 mb-4 rounded-lg" />
                
                <div className="space-y-2.5 flex-grow">
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-4 w-full rounded-md" />
                  <Skeleton className="h-4 w-5/6 rounded-md" />
                </div>

                <Skeleton className="h-5 w-24 mt-5 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default BlogSkeleton;

