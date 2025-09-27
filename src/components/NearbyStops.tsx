import { MapPin, Clock, Navigation, Star, UserMinus, Users, IndianRupee } from "lucide-react";
import { OccupancyIndicator } from "./OccupancyIndicator";

interface Stop {
  id: string;
  name: string;
  distance: string;
  routes: string[];
  nextArrivals: { 
    route: string; 
    time: string;
    passengersAlighting?: number;
    currentOccupancy?: number;
    maxCapacity?: number;
    estimatedFare?: number;
  }[];
  isFavorite?: boolean;
}

interface NearbyStopsProps {
  stops?: Stop[];
  onToggleFavorite?: (stopId: string) => void;
}

export function NearbyStops({ stops = [], onToggleFavorite }: NearbyStopsProps) {
  const mockStops: Stop[] = [
    {
      id: '1',
      name: 'New Bus Stand Bathinda',
      distance: '120m',
      routes: ['BT-01', 'BT-18', 'BT-25'],
      nextArrivals: [
        { route: 'BT-01', time: '5 min', passengersAlighting: 12, currentOccupancy: 38, maxCapacity: 50, estimatedFare: 16 },
        { route: 'BT-18', time: '15 min', passengersAlighting: 8, currentOccupancy: 25, maxCapacity: 45, estimatedFare: 12 },
      ],
      isFavorite: true
    },
    {
      id: '2',
      name: 'Park Plaza Bus Stop',
      distance: '250m',
      routes: ['ZR-15', 'ZR-22'],
      nextArrivals: [
        { route: 'ZR-15', time: '3 min', passengersAlighting: 15, currentOccupancy: 42, maxCapacity: 50, estimatedFare: 18 },
        { route: 'ZR-22', time: '18 min', passengersAlighting: 6, currentOccupancy: 28, maxCapacity: 45, estimatedFare: 14 },
      ],
      isFavorite: false
    },
    {
      id: '3',
      name: 'Patiala Main Bus Stand',
      distance: '180m',
      routes: ['PT-23', 'PT-11'],
      nextArrivals: [
        { route: 'PT-23', time: '12 min', passengersAlighting: 18, currentOccupancy: 45, maxCapacity: 50, estimatedFare: 25 },
        { route: 'PT-11', time: '25 min', passengersAlighting: 10, currentOccupancy: 32, maxCapacity: 50, estimatedFare: 20 },
      ],
      isFavorite: true
    },
    {
      id: '4',
      name: 'Golewala Bus Stop',
      distance: '320m',
      routes: ['FD-07', 'FD-14'],
      nextArrivals: [
        { route: 'FD-07', time: '8 min', passengersAlighting: 4, currentOccupancy: 22, maxCapacity: 40, estimatedFare: 15 },
        { route: 'FD-14', time: '22 min', passengersAlighting: 7, currentOccupancy: 35, maxCapacity: 45, estimatedFare: 12 },
      ],
      isFavorite: false
    },
    {
      id: '5',
      name: 'Elante Mall',
      distance: '450m',
      routes: ['ZR-15', 'ZR-08'],
      nextArrivals: [
        { route: 'ZR-15', time: '6 min', passengersAlighting: 20, currentOccupancy: 48, maxCapacity: 50, estimatedFare: 22 },
        { route: 'ZR-08', time: '14 min', passengersAlighting: 9, currentOccupancy: 30, maxCapacity: 45, estimatedFare: 18 },
      ],
      isFavorite: false
    }
  ];

  const displayStops = stops.length > 0 ? stops : mockStops;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="font-medium">Nearby Stops</h2>
        <button className="text-sm text-primary hover:underline">View all</button>
      </div>
      
      {displayStops.map((stop) => (
        <div key={stop.id} className="bg-card border border-border rounded-lg p-4">
          {/* Stop Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center mt-0.5">
                <MapPin className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-medium">{stop.name}</h3>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Navigation className="w-3 h-3" />
                  <span>{stop.distance} away</span>
                </div>
              </div>
            </div>
            
            <button
              onClick={() => onToggleFavorite?.(stop.id)}
              className={`p-2 rounded-full transition-colors ${
                stop.isFavorite 
                  ? 'text-yellow-500 bg-yellow-50 hover:bg-yellow-100' 
                  : 'text-muted-foreground hover:bg-accent'
              }`}
            >
              <Star className={`w-4 h-4 ${stop.isFavorite ? 'fill-current' : ''}`} />
            </button>
          </div>
          
          {/* Routes */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-muted-foreground">Routes:</span>
            <div className="flex gap-1">
              {stop.routes.map((route) => (
                <span
                  key={route}
                  className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-md font-medium"
                >
                  {route}
                </span>
              ))}
            </div>
          </div>
          
          {/* Next Arrivals */}
          <div className="space-y-3">
            <span className="text-sm text-muted-foreground">Next arrivals:</span>
            {stop.nextArrivals.map((arrival, index) => {
              const availableSeats = arrival.currentOccupancy && arrival.passengersAlighting && arrival.maxCapacity
                ? Math.max(0, arrival.currentOccupancy - arrival.passengersAlighting)
                : null;
              const occupancyRatio = availableSeats && arrival.maxCapacity 
                ? availableSeats / arrival.maxCapacity 
                : null;
              
              return (
                <div key={index} className="bg-accent/50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded font-medium">
                        {arrival.route}
                      </span>
                    </div>
                    <div className="flex items-center gap-1 text-sm font-medium">
                      <Clock className="w-3 h-3" />
                      <span>{arrival.time}</span>
                    </div>
                  </div>
                  
                  {/* Passenger Information */}
                  {arrival.passengersAlighting !== undefined && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <UserMinus className="w-3 h-3" />
                        <span>{arrival.passengersAlighting} getting off at this stop</span>
                      </div>
                      
                      {availableSeats !== null && arrival.maxCapacity && (
                        <div className="space-y-1">
                          <div className="text-xs text-muted-foreground">Expected seats available:</div>
                          <OccupancyIndicator 
                            current={availableSeats}
                            max={arrival.maxCapacity}
                            size="sm"
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}