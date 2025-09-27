import { Clock, MapPin, Navigation, ArrowRight, Users, UserMinus, IndianRupee } from "lucide-react";
import { Badge } from "./ui/badge";
import { OccupancyIndicator } from "./OccupancyIndicator";
import { OccupancyLegend } from "./OccupancyLegend";

interface RouteStop {
  id: string;
  name: string;
  arrivalTime: string;
  isCurrentLocation?: boolean;
  isPassed?: boolean;
  delay?: number;
  passengersAlighting?: number;
  currentOccupancy?: number;
  maxCapacity?: number;
  fareFromStart?: number;
  distanceFromStart?: number;
}

interface RouteDetailsProps {
  routeNumber: string;
  routeName: string;
  direction: string;
  stops: RouteStop[];
  currentStop?: string;
  nextStop?: string;
  estimatedArrival?: string;
}

export function RouteDetails({
  routeNumber,
  routeName,
  direction,
  stops,
  currentStop,
  nextStop,
  estimatedArrival
}: RouteDetailsProps) {
  return (
    <div className="space-y-4">
      {/* Route Header */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center font-bold">
              {routeNumber}
            </div>
            <div>
              <h2 className="font-medium">{routeName}</h2>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Navigation className="w-3 h-3" />
                <span>{direction}</span>
              </div>
            </div>
          </div>
          <Badge variant="outline">Live Tracking</Badge>
        </div>
        
        {estimatedArrival && (
          <div className="bg-accent rounded-lg p-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Next arrival at {nextStop}:</span>
              <div className="flex items-center gap-1 font-medium">
                <Clock className="w-4 h-4" />
                <span>{estimatedArrival}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Route Timeline */}
      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="font-medium">Route Timeline</h3>
        </div>
        
        <div className="relative">
          {stops.map((stop, index) => {
            const isLast = index === stops.length - 1;
            const isCurrent = stop.id === currentStop;
            const isPassed = stop.isPassed;
            
            return (
              <div key={stop.id} className="relative flex items-center p-4 hover:bg-accent/50 transition-colors">
                {/* Timeline Line */}
                {!isLast && (
                  <div className={`absolute left-8 top-12 w-0.5 h-8 ${
                    isPassed ? 'bg-green-500' : 'bg-border'
                  }`} />
                )}
                
                {/* Timeline Dot */}
                <div className={`w-4 h-4 rounded-full flex-shrink-0 mr-4 ${
                  isCurrent 
                    ? 'bg-primary animate-pulse' 
                    : isPassed 
                    ? 'bg-green-500' 
                    : 'bg-border'
                }`} />
                
                {/* Stop Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className={`font-medium ${isCurrent ? 'text-primary' : ''}`}>
                        {stop.name}
                      </h4>
                      {isCurrent && (
                        <p className="text-xs text-primary">Current location</p>
                      )}
                      
                      {/* Passenger and Fare Information */}
                      {stop.passengersAlighting !== undefined && !isPassed && (
                        <div className="mt-3 space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <UserMinus className="w-3 h-3" />
                              <span>{stop.passengersAlighting} passengers getting off</span>
                            </div>
                            {stop.fareFromStart && (
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <IndianRupee className="w-3 h-3" />
                                <span>₹{stop.fareFromStart}</span>
                              </div>
                            )}
                          </div>
                          {stop.currentOccupancy !== undefined && stop.maxCapacity && (
                            <div className="space-y-1">
                              <div className="text-xs text-muted-foreground">Expected occupancy after this stop:</div>
                              <OccupancyIndicator 
                                current={Math.max(0, stop.currentOccupancy - stop.passengersAlighting)}
                                max={stop.maxCapacity}
                                size="sm"
                              />
                            </div>
                          )}
                        </div>
                      )}
                      
                      {/* Fare for upcoming stops */}
                      {!isPassed && !isCurrent && stop.fareFromStart && (
                        <div className="mt-2 flex items-center gap-1 text-xs text-muted-foreground">
                          <IndianRupee className="w-3 h-3" />
                          <span>₹{stop.fareFromStart} from start</span>
                          {stop.distanceFromStart && (
                            <span>• {stop.distanceFromStart}km</span>
                          )}
                        </div>
                      )}
                    </div>
                    
                    <div className="text-right ml-4">
                      <div className={`text-sm ${isPassed ? 'text-muted-foreground' : 'font-medium'}`}>
                        {stop.arrivalTime}
                      </div>
                      {stop.delay && stop.delay > 0 && (
                        <div className="text-xs text-orange-600">
                          +{stop.delay} min
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Current Location Indicator */}
                {stop.isCurrentLocation && (
                  <div className="ml-2">
                    <MapPin className="w-4 h-4 text-blue-500" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Occupancy Legend */}
      <OccupancyLegend />
    </div>
  );
}