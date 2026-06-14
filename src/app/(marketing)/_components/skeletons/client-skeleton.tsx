import Skeleton from "../../_components/ui/skeleton";

const ClientSkeleton = () => {
  return (
    <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-blue-50 via-blue-50 to-white">
      <div className="max-w-7xl mx-auto">

        {/* Header Skeleton */}
        <div className="text-center mb-14">
          <Skeleton className="h-10 w-64 mx-auto mb-4 rounded-lg" />
          <Skeleton className="h-6 w-96 mx-auto rounded-lg" />
        </div>

        {/* Slider Skeleton 1 */}
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-scroll">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[160px] sm:w-[180px] md:w-[220px] mx-4 bg-white rounded-lg shadow-md p-4"
              >
                <div className="h-24 md:h-28 flex items-center justify-center">
                  <Skeleton className="w-full h-20 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Skeleton 2 */}
        <div className="relative overflow-hidden mt-6">
          <div className="flex w-max animate-scroll">
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-[160px] sm:w-[180px] md:w-[220px] mx-4 bg-white rounded-lg shadow-md p-4"
              >
                <div className="h-24 md:h-28 flex items-center justify-center">
                  <Skeleton className="w-full h-20 rounded-md" />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ClientSkeleton;
