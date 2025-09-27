import { useState, useEffect, useCallback } from "react";
import { MapPin, Bus, Navigation, Settings, Eye, EyeOff, Zap } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";

interface BusLocation {
  id: string;
  routeNumber: string;
  routeName: string;
  lat: number;
  lng: number;
  direction: string;
  occupancy: 'low' | 'medium' | 'high';
  speed: number;
  nextStopETA: string;
  nextStopName: string;
  passengerCount: number;
  maxCapacity: number;
  isApproacingUser?: boolean;
}

interface Stop {
  id: string;
  name: string;
  lat: number;
  lng: number;
  routes: string[];
}

interface RealTimeLiveMapProps {
  buses?: BusLocation[];
  userLocation?: { lat: number; lng: number };
  onBusClick?: (bus: BusLocation) => void;
}

export function RealTimeLiveMap({ buses = [], userLocation, onBusClick }: RealTimeLiveMapProps) {
  const [lowBandwidthMode, setLowBandwidthMode] = useState(false);
  const [simulatedBuses, setSimulatedBuses] = useState<BusLocation[]>([]);
  const [selectedBus, setSelectedBus] = useState<BusLocation | null>(null);
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // Mock bus stops for Punjab cities
  const busStops: Stop[] = [
    { id: '1', name: 'Old Bus Stand Fauji Chowk', lat: 30.2110, lng: 74.9455, routes: ['BT-01', 'BT-12'] },
    { id: '2', name: 'New Bus Stand Bathinda', lat: 30.2118, lng: 74.9463, routes: ['BT-01'] },
    { id: '3', name: 'Elante Mall', lat: 30.6440, lng: 76.8185, routes: ['ZR-15'] },
    { id: '4', name: 'Patiala Main Bus Stand', lat: 30.3398, lng: 76.3869, routes: ['BT-01', 'PT-03'] },
    { id: '5', name: 'Golewala Bus Stop', lat: 30.6704, lng: 74.7572, routes: ['FD-07'] },
    { id: '6', name: 'IT City Mohali', lat: 30.6942, lng: 76.7372, routes: ['ZR-22'] },
  ];

  // Initialize simulated buses
  const initializeBuses = useCallback(() => {
    const initialBuses: BusLocation[] = [
      {
        id: '1',
        routeNumber: 'BT-01',
        routeName: 'Bathinda - Patiala Express',
        lat: 30.2110,
        lng: 74.9455,
        direction: 'East',
        occupancy: 'medium',
        speed: 45,
        nextStopETA: '5 min',
        nextStopName: 'New Bus Stand Bathinda',
        passengerCount: 35,
        maxCapacity: 50,
        isApproacingUser: true
      },
      {
        id: '2',
        routeNumber: 'ZR-15',
        routeName: 'Zirakpur - Chandigarh',
        lat: 30.6440,
        lng: 76.8185,
        direction: 'South',
        occupancy: 'high',
        speed: 38,
        nextStopETA: '3 min',
        nextStopName: 'Elante Mall',
        passengerCount: 42,
        maxCapacity: 45
      },
      {
        id: '3',
        routeNumber: 'FD-07',
        routeName: 'Faridkot Local',
        lat: 30.6704,
        lng: 74.7572,
        direction: 'North',
        occupancy: 'low',
        speed: 32,
        nextStopETA: '8 min',
        nextStopName: 'Golewala Bus Stop',
        passengerCount: 15,
        maxCapacity: 40
      },
      {
        id: '4',
        routeNumber: 'PT-03',
        routeName: 'Patiala City Circular',
        lat: 30.3398,
        lng: 76.3869,
        direction: 'West',
        occupancy: 'medium',
        speed: 40,
        nextStopETA: '7 min',
        nextStopName: 'Mall Road',
        passengerCount: 28,
        maxCapacity: 42
      },
      {
        id: '5',
        routeNumber: 'BT-12',
        routeName: 'Bathinda Local Loop',
        lat: 30.2125,
        lng: 74.9470,
        direction: 'South',
        occupancy: 'low',
        speed: 35,
        nextStopETA: '4 min',
        nextStopName: 'Railway Station',
        passengerCount: 18,
        maxCapacity: 38
      },
      {
        id: '6',
        routeNumber: 'ZR-22',
        routeName: 'Zirakpur - Mohali Express',
        lat: 30.6942,
        lng: 76.7372,
        direction: 'East',
        occupancy: 'high',
        speed: 42,
        nextStopETA: '6 min',
        nextStopName: 'IT City',
        passengerCount: 46,
        maxCapacity: 48
      }
    ];
    setSimulatedBuses(initialBuses);
  }, []);

  // Simulate real-time bus movement and updates
  useEffect(() => {
    initializeBuses();
    
    const interval = setInterval(() => {
      setSimulatedBuses(prevBuses => 
        prevBuses.map(bus => {
          // Simulate movement (very subtle)
          const newLat = bus.lat + (Math.random() - 0.5) * 0.0001;
          const newLng = bus.lng + (Math.random() - 0.5) * 0.0001;
          
          // Simulate ETA changes
          const currentETA = parseInt(bus.nextStopETA);
          let newETA = currentETA;
          if (Math.random() < 0.3) { // 30% chance of ETA change
            newETA = Math.max(1, currentETA + (Math.random() < 0.5 ? -1 : 1));
          }
          
          // Simulate occupancy changes
          let newOccupancy = bus.occupancy;
          let newPassengerCount = bus.passengerCount;
          if (Math.random() < 0.2) { // 20% chance of occupancy change
            const change = Math.floor((Math.random() - 0.5) * 6);
            newPassengerCount = Math.max(5, Math.min(bus.maxCapacity, bus.passengerCount + change));
            
            const occupancyRatio = newPassengerCount / bus.maxCapacity;
            if (occupancyRatio < 0.4) newOccupancy = 'low';
            else if (occupancyRatio < 0.8) newOccupancy = 'medium';
            else newOccupancy = 'high';
          }

          return {
            ...bus,
            lat: newLat,
            lng: newLng,
            nextStopETA: `${newETA} min`,
            occupancy: newOccupancy,
            passengerCount: newPassengerCount
          };
        })
      );
      setLastUpdate(Date.now());
    }, lowBandwidthMode ? 10000 : 3000); // Update every 3s normal, 10s low bandwidth

    return () => clearInterval(interval);
  }, [lowBandwidthMode, initializeBuses]);

  const displayBuses = buses.length > 0 ? buses : simulatedBuses;

  const getOccupancyColor = (occupancy: string) => {
    switch (occupancy) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const handleBusClick = (bus: BusLocation) => {
    setSelectedBus(bus);
    onBusClick?.(bus);
  };

  return (
    <div className="relative h-96 lg:h-[500px] bg-accent rounded-lg overflow-hidden">
      {/* Live Tracking Badge */}
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="default" className={`${lowBandwidthMode ? 'bg-orange-500' : 'bg-green-500'} text-white animate-pulse`}>
          <Zap className="w-3 h-3 mr-1" />
          {lowBandwidthMode ? 'Low Bandwidth' : 'Live Tracking'}
        </Badge>
      </div>

      {/* Map Background */}
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1642428899339-db778a4af19a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwdWJsaWMlMjB0cmFuc3BvcnQlMjBtYXB8ZW58MXx8fHwxNzU3NzcxOTA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Transit Map"
        className={`w-full h-full object-cover ${lowBandwidthMode ? 'opacity-40' : 'opacity-60'}`}
      />
      
      {/* Map Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
      
      {/* Bus Stops - Simple circles in low bandwidth mode */}
      {!lowBandwidthMode && busStops.map((stop, index) => (
        <div
          key={stop.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${15 + index * 12}%`,
            top: `${40 + index * 8}%`,
          }}
        >
          <div className="w-2 h-2 bg-gray-600 rounded-full border border-white shadow-sm" />
        </div>
      ))}
      
      {/* Bus Markers with Real-time Animation */}
      {displayBuses.map((bus, index) => (
        <div
          key={bus.id}
          className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-1000 ${
            bus.isApproacingUser && !lowBandwidthMode ? 'animate-pulse' : ''
          }`}
          style={{
            left: `${20 + index * 25}%`,
            top: `${30 + index * 15}%`,
          }}
          onClick={() => handleBusClick(bus)}
        >
          <div className="relative">
            {/* Bus Icon */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-lg transition-colors duration-300 ${
              getOccupancyColor(bus.occupancy)
            } ${bus.isApproacingUser && !lowBandwidthMode ? 'ring-2 ring-blue-400 ring-opacity-60' : ''}`}>
              <Bus className="w-4 h-4" />
            </div>
            
            {/* Route Number Label */}
            {!lowBandwidthMode && (
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-background px-2 py-1 rounded text-xs font-medium shadow-md border">
                {bus.routeNumber}
              </div>
            )}
            
            {/* Movement Trail (subtle) */}
            {!lowBandwidthMode && (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-blue-200 opacity-20 animate-ping" />
            )}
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
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-blue-300 opacity-30 animate-ping" />
        </div>
      )}
      
      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        {/* Low Bandwidth Toggle */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setLowBandwidthMode(!lowBandwidthMode)}
          className="w-10 h-10 p-0 bg-background"
        >
          {lowBandwidthMode ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
        </Button>
        
        <Button variant="outline" size="sm" className="w-10 h-10 p-0 bg-background">
          <Navigation className="w-4 h-4" />
        </Button>
        
        <Button variant="outline" size="sm" className="w-10 h-10 p-0 bg-background">
          <MapPin className="w-4 h-4" />
        </Button>
      </div>
      
      {/* Occupancy Legend */}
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

      {/* Live Update Indicator */}
      <div className="absolute bottom-4 right-4 bg-background/90 backdrop-blur-sm rounded-lg p-2 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span>Updated {Math.floor((Date.now() - lastUpdate) / 1000)}s ago</span>
        </div>
      </div>

      {/* Bus Details Popover */}
      {selectedBus && (
        <Popover open={!!selectedBus} onOpenChange={() => setSelectedBus(null)}>
          <PopoverTrigger asChild>
            <div className="absolute top-1/2 left-1/2 w-0 h-0" />
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold ${
                    getOccupancyColor(selectedBus.occupancy)
                  }`}>
                    {selectedBus.routeNumber}
                  </div>
                  <div>
                    <div className="font-medium">{selectedBus.routeName}</div>
                    <div className="text-sm text-muted-foreground">
                      Next: {selectedBus.nextStopName}
                    </div>
                  </div>
                </div>
                <Badge variant="secondary">
                  ETA: {selectedBus.nextStopETA}
                </Badge>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-muted-foreground">Occupancy</div>
                  <div className="font-medium capitalize">{selectedBus.occupancy}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Passengers</div>
                  <div className="font-medium">{selectedBus.passengerCount}/{selectedBus.maxCapacity}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Speed</div>
                  <div className="font-medium">{selectedBus.speed} km/h</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Direction</div>
                  <div className="font-medium">{selectedBus.direction}</div>
                </div>
              </div>

              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    selectedBus.occupancy === 'high' ? 'bg-red-500' :
                    selectedBus.occupancy === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                  }`}
                  style={{ width: `${(selectedBus.passengerCount / selectedBus.maxCapacity) * 100}%` }}
                />
              </div>
            </div>
          </PopoverContent>
        </Popover>
      )}
    </div>
  );
}