"use client";

import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const customIcon = new L.Icon({
  iconUrl: "/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowUrl: "/images/marker-shadow.png",
  shadowSize: [41, 41],
});

const OFFICE_LOCATION = { lat: 21.2387002, lng: 72.8893472 };

const isSecureContext = typeof window !== 'undefined' &&
  (window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1');

function SetViewOnLoad({ center }: { center: { lat: number; lng: number } }) {
  const map = useMap();
  useEffect(() => {
    try {
      if (map) {
        map.setView(center, 15);
      }
    } catch (error) {
      console.error("Error setting map view:", error);
    }
  }, [center, map]);
  return null;
}

const Map = () => {
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const mapRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && "geolocation" in navigator && isSecureContext) {
      try {
        navigator.geolocation.getCurrentPosition(
          (pos) => {
            setUserPosition({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          },
          (error) => {
            console.debug("Geolocation unavailable:", error.message);
          },
          {
            timeout: 5000,
            maximumAge: 60000,
            enableHighAccuracy: false
          }
        );
      } catch (err) {
        console.debug("Failed to request geolocation:", err);
      }
    }
  }, []);

  const handleMapReady = () => {
    try {
      if (mapRef.current) {
        const attributionControl = mapRef.current.attributionControl;
        if (attributionControl) {
          mapRef.current.removeControl(attributionControl);
        }
        setMapLoaded(true);
      }
    } catch (error) {
      console.error("Error in map ready handler:", error);
    }
  };

  return (
    <div className="relative map-container rounded-2xl overflow-hidden shadow-xl border border-gray-200/20 transition-all duration-300 hover:shadow-2xl group">
      <div className="absolute inset-0 bg-gradient-to-t from-blue-950/10 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-orange-300/30 to-transparent z-10"></div>
      <div className="absolute -top-[100px] -right-[100px] w-[200px] h-[200px] bg-orange-300/5 rounded-full blur-[80px] z-10 group-hover:opacity-100 opacity-0 transition-opacity duration-500"></div>

      <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
        <div className="bg-white/90 backdrop-blur-sm py-2 px-4 rounded-full shadow-md border border-gray-100 hidden sm:flex items-center">
          <div className="h-2 w-2 rounded-full bg-orange-400 animate-pulse mr-2"></div>
          <span className="text-sm font-medium text-blue-950">Our Office Location</span>
        </div>
        <div className="bg-white/90 backdrop-blur-sm py-2 px-4 rounded-full shadow-md border border-gray-100 hidden sm:flex items-center text-sm max-w-[65%]">
          <span className="font-medium text-blue-950 truncate" title="MBC- Meridian Business Center, 114, Lajamni Chowk, opposite Opera Business center, Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101">MBC- Meridian Business Center, 114, Lajamni Chowk, Mota Varachha, Surat</span>
        </div>
      </div>

      <div className="h-[500px] w-full">
        {typeof window !== 'undefined' && (
          <MapContainer
            key="map-container"
            center={OFFICE_LOCATION}
            zoom={15}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
            attributionControl={true}
            whenReady={handleMapReady}
            ref={(map) => { mapRef.current = map; }}
            className="z-0"
          >
            <TileLayer
              url={`https://tiles.stadiamaps.com/tiles/osm_bright/{z}/{x}/{y}{r}.png?api_key=${process.env.NEXT_PUBLIC_STADIA_MAPS_API_KEY}`}
              attribution='&copy; <a href="https://stadiamaps.com/attribution/">Stadia Maps</a> &copy; <a href="https://openmaptiles.org/">OpenMapTiles</a> &copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              maxZoom={20}
            />

            <Marker position={OFFICE_LOCATION} icon={customIcon}>
              <Popup className="custom-popup">
                <div className="text-center">
                  <h3 className="font-bold text-blue-950">Trademark Office</h3>
                  <p className="text-sm text-gray-600">MBC- Meridian Business Center, 114, Lajamni Chowk, opposite Opera Business center, Shanti Niketan Society, Mota Varachha, Surat, Gujarat 394101</p>
                  <div className="mt-2 pt-2 border-t border-gray-100">
                    <a
                      href="https://maps.app.goo.gl/ELAW6jSzwVrjzv1D9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-orange-500 hover:text-orange-600 transition-colors"
                    >
                      Get Directions
                    </a>
                  </div>
                </div>
              </Popup>
            </Marker>

            {userPosition && (
              <Marker
                position={userPosition}
                icon={new L.Icon({
                  iconUrl: "/images/marker-icon-blue.png",
                  iconSize: [25, 41],
                  iconAnchor: [12, 41],
                  popupAnchor: [1, -34],
                  shadowUrl: "/images/marker-shadow.png",
                  shadowSize: [41, 41],
                })}
              >
                <Popup>
                  <div className="text-center">
                    <h3 className="font-bold text-blue-950">Your Location</h3>
                  </div>
                </Popup>
              </Marker>
            )}

            {mapLoaded && <SetViewOnLoad center={OFFICE_LOCATION} />}

            <style jsx global>{`
              .leaflet-popup-content-wrapper {
                border-radius: 12px;
                box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
              }
              .leaflet-popup-content {
                margin: 12px 16px;
                min-width: 200px;
              }
              .leaflet-container a {
                color: #f97316;
              }
              /* Hide attribution completely */
              // .leaflet-control-attribution {
              //   display: none !important;
              // }
              
              /* Mobile responsive popup styles */
              @media (max-width: 768px) {
                .leaflet-popup {
                  max-width: 85vw !important;
                }
                .leaflet-popup-content-wrapper {
                  max-width: 100%;
                }
                .leaflet-popup-content {
                  margin: 8px 12px;
                  min-width: auto;
                  max-width: 100%;
                  font-size: 0.9rem;
                }
                .leaflet-popup-content h3 {
                  font-size: 1rem;
                }
                .leaflet-popup-content p {
                  font-size: 0.8rem;
                  white-space: normal;
                  word-break: break-word;
                }
              }
            `}</style>
          </MapContainer>
        )}
      </div>

      <div className="absolute bottom-4 right-4 flex flex-col gap-2 z-20">
        <button
          onClick={() => {
            try {
              if (mapRef.current) {
                mapRef.current.setView(OFFICE_LOCATION, 15);
              }
            } catch (error) {
              console.error("Error centering map:", error);
            }
          }}
          className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors"
          aria-label="Center map on office"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-950">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </button>
        {userPosition && (
          <button
            onClick={() => {
              try {
                if (userPosition && mapRef.current) {
                  mapRef.current.setView(userPosition, 15);
                }
              } catch (error) {
                console.error("Error centering map on user:", error);
              }
            }}
            className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors"
            aria-label="Center map on your location"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-950">
              <circle cx="12" cy="12" r="10"></circle>
              <circle cx="12" cy="12" r="3"></circle>
            </svg>
          </button>
        )}
        <button
          onClick={() => {
            try {
              if (mapRef.current) {
                mapRef.current.zoomIn();
              }
            } catch (error) {
              console.error("Error zooming in:", error);
            }
          }}
          className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors"
          aria-label="Zoom in"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-950">
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
        <button
          onClick={() => {
            try {
              if (mapRef.current) {
                mapRef.current.zoomOut();
              }
            } catch (error) {
              console.error("Error zooming out:", error);
            }
          }}
          className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center hover:bg-blue-50 transition-colors"
          aria-label="Zoom out"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-950">
            <line x1="5" y1="12" x2="19" y2="12"></line>
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Map;
