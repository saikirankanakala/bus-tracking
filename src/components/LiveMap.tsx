import { MapPin, Bus, Navigation } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BusLocation {
  id: string;
  routeNumber: string;
  lat: number;
  lng: number;
  direction: string;
  occupancy: 'low' | 'medium' | 'high';
}

interface LiveMapProps {
  buses?: BusLocation[];
  userLocation?: { lat: number; lng: number };
}

export function LiveMap({ buses = [], userLocation }: LiveMapProps) {
  // Mock bus positions for Punjab cities
  const mockBuses: BusLocation[] = [
    { id: '1', routeNumber: 'BT-01', lat: 30.2110, lng: 74.9455, direction: 'East', occupancy: 'medium' },
    { id: '2', routeNumber: 'ZR-15', lat: 30.6440, lng: 76.8185, direction: 'South', occupancy: 'high' },
    { id: '3', routeNumber: 'FD-07', lat: 30.6704, lng: 74.7572, direction: 'North', occupancy: 'low' },
    { id: '4', routeNumber: 'PT-23', lat: 30.3398, lng: 76.3869, direction: 'West', occupancy: 'medium' },
  ];

  const displayBuses = buses.length > 0 ? buses : mockBuses;

  return (
    <div className="relative h-96 lg:h-[500px] bg-accent rounded-lg overflow-hidden">
      {/* Map Background */}
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1642428899339-db778a4af19a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjB0cmFuc3BvcnQlMjBtYXB8ZW58MXx8fHwxNzU3NzcxOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Transit Map"
        className="w-full h-full object-cover opacity-60"
      />
      
      {/* Map Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
      
      {/* Bus Markers */}
      {displayBuses.map((bus, index) => (
        <div
          key={bus.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${20 + index * 25}%`,
            top: `${30 + index * 15}%`,
          }}
        >
          <div className="relative">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg ${
              bus.occupancy === 'high' ? 'bg-red-500' : 
              bus.occupancy === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
            }`}>
              <Bus className="w-4 h-4" />
            </div>
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-background px-2 py-1 rounded text-xs font-medium shadow-md border">
              {bus.routeNumber}
            </div>
          </div>
        </div>
      ))}
      
      {/* User Location */}
      {userLocation && (
        <div
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: '50%', top: '60%' }}
        >
          <div className="w-4 h-4 bg-blue-500 rounded-full border-2 border-white shadow-lg animate-pulse" />
        </div>
      )}
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <button className="w-10 h-10 bg-background rounded-lg shadow-md flex items-center justify-center hover:bg-accent transition-colors">
          <Navigation className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 bg-background rounded-lg shadow-md flex items-center justify-center hover:bg-accent transition-colors">
          <MapPin className="w-5 h-5" />
        </button>
      </div>
      
      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-background/90 backdrop-blur-sm rounded-lg p-3 text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span>Low</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span>Medium</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span>High</span>
          </div>
        </div>
      </div>
    </div>
  );
}