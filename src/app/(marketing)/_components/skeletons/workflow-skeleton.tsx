import Skeleton from "../../_components/ui/skeleton";

const WorkflowSkeleton = () => {
  return (
    <section className="relative py-16 sm:py-20 md:py-24 px-4 sm:px-6 md:px-12 lg:px-20 overflow-hidden bg-gradient-to-br from-blue-50/90 via-white to-blue-50/80">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:32px_32px] opacity-[0.04]" />
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-orange-300/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-400/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Badge skeleton */}
        <div className="flex justify-center mb-4 sm:mb-5">
          <Skeleton className="h-9 w-40 rounded-full bg-white/80" />
        </div>

        {/* Heading skeleton */}
        <div className="text-center mb-3 sm:mb-4 px-2">
          <Skeleton className="h-8 sm:h-10 md:h-12 w-full max-w-md mx-auto rounded-lg bg-blue-950/10" />
        </div>
        <div className="text-center mb-10 sm:mb-12 md:mb-14">
          <Skeleton className="h-5 w-full max-w-xl mx-auto rounded-md bg-gray-200/80" />
        </div>

        {/* Image placeholder – matches workflow aspect & padding */}
        <div className="relative w-full">
          <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl bg-white/50 p-2 sm:p-3 md:p-4 ring-1 ring-blue-100/50">
            <div className="relative w-full aspect-[5/3] sm:aspect-[16/9] min-h-[200px] sm:min-h-[280px] md:min-h-[360px] rounded-xl sm:rounded-2xl overflow-hidden">
              <Skeleton className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-blue-100/60 via-gray-100 to-blue-50/60" />
              {/* Subtle grid overlay */}
              <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] bg-[length:24px_24px] opacity-[0.06]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSkeleton;
