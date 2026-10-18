import Image from "next/image";
import { MapPin } from "lucide-react";

const GOOGLE_MAPS_URL = "https://maps.app.goo.gl/ELAW6jSzwVrjzv1D9";
const OFFICE_ADDRESS = "MBC- Meridian Business Center, 114, Lajamni Chowk, opposite Opera Business center, Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101";

const Map = () => {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-200/50 bg-white transition-all duration-300 hover:shadow-2xl hover:border-orange-300/40 group">
      <a
        href={GOOGLE_MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Open in Google Maps"
        aria-label="Open Trademark Eaze office location on Google Maps"
        className="block relative h-[420px] sm:h-[480px] w-full overflow-hidden cursor-pointer"
      >
        {/* Map Image - unoptimized and without darkening overlay for crystal-clear sharpness */}
        <Image
          src="/images/image.png"
          alt="Trademark Eaze office location map"
          fill
          priority
          unoptimized
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover object-center pointer-events-none select-none"
        />

        {/* Top Floating Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-3 z-10 pointer-events-none">
          <div className="bg-white/95 backdrop-blur-md py-2 px-4 rounded-full shadow-md border border-gray-100 flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold text-blue-950">Our Office Location</span>
          </div>

          <div
            className="bg-white/95 backdrop-blur-md py-2 px-4 rounded-full shadow-md border border-gray-100 hidden md:flex items-center text-xs font-medium text-blue-950 max-w-[55%] truncate"
            title={OFFICE_ADDRESS}
          >
            <MapPin size={14} className="text-orange-500 mr-1.5 shrink-0" />
            <span className="truncate">MBC- Meridian Business Center, Mota Varachha</span>
          </div>
        </div>
      </a>
    </div>
  );
};

export default Map;
