import Skeleton from "../../_components/ui/skeleton";

export const FaqSkeleton = () => {
  return (
    <div className="space-y-12 w-full overflow-x-hidden">
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Skeleton className="h-8 w-32 rounded-full" />
          </div>
          <Skeleton className="h-12 w-3/4 md:w-1/2 mx-auto mb-4" />
          <Skeleton className="h-5 w-full max-w-2xl mx-auto mb-10" />
          
          <div className="max-w-md mx-auto">
            <Skeleton className="h-12 w-full rounded-full" />
          </div>
        </div>
      </section>
      
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            {Array(5).fill(0).map((_, index) => (
              <div key={index} className="mb-4 rounded-xl backdrop-blur-sm bg-white/80 shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4">
                  <Skeleton className="h-6 w-3/4" />
                </div>
                <div className="px-6 py-4 border-t border-gray-100 bg-gray-50/50 hidden">
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-10 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Skeleton className="h-8 w-32 rounded-full mx-auto mb-3" />
            <Skeleton className="h-10 w-64 mx-auto mb-4" />
            <Skeleton className="h-5 w-full max-w-xl mx-auto" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {Array(3).fill(0).map((_, index) => (
              <div key={index} className="p-6 backdrop-blur-sm bg-white/80 rounded-2xl shadow-lg border border-white">
                <Skeleton className="h-12 w-12 rounded-full mb-4" />
                <Skeleton className="h-6 w-3/4 mb-3" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-3/4 mb-5" />
                
                <div className="mt-2 pt-4 border-t border-gray-100">
                  <Skeleton className="h-4 w-36" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-6 md:p-8 lg:p-12 shadow-xl relative overflow-hidden">
            <div className="max-w-3xl mx-auto text-center">
              <Skeleton className="h-10 w-3/4 mx-auto mb-4 bg-white/20" />
              <Skeleton className="h-5 w-full mx-auto mb-6 md:mb-8 bg-white/20" />
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Skeleton className="h-12 w-40 sm:w-48 mx-auto sm:mx-0 rounded-full bg-white/50" />
                <Skeleton className="h-12 w-40 sm:w-48 mx-auto sm:mx-0 rounded-full bg-white/20" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}; 