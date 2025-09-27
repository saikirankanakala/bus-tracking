import { useState, useEffect } from "react";
import { MapPin, Bus, Clock, Users, Navigation, TrendingUp, Activity } from "lucide-react";
import { Badge } from "./ui/badge";

interface StopArrival {
  routeNumber: string;
  routeName: string;
  estimatedArrival: string;
  occupancy: 'low' | 'medium' | 'high';
  passengerCount: number;
  maxCapacity: number;
  delay?: number;
  isLive: boolean;
}

interface NearbyStop {
  id: string;
  name: string;
  distance: string;
  walkingTime: string;
  arrivals: StopArrival[];
  totalPassengersWaiting?: number;
  accessibilityFeatures?: string[];
}

export function LiveNearbyStops() {
  const [stops, setStops] = useState<NearbyStop[]>([
    {
      id: '1',
      name: 'Old Bus Stand Fauji Chowk',
      distance: '120m',
      walkingTime: '2 min',
      totalPassengersWaiting: 18,
      accessibilityFeatures: ['Wheelchair Access', 'Audio Announcements'],
      arrivals: [
        {
          routeNumber: 'BT-01',
          routeName: 'Bathinda - Patiala Express',
          estimatedArrival: '3 min',
          occupancy: 'medium',
          passengerCount: 35,
          maxCapacity: 50,
          isLive: true
        },
        {
          routeNumber: 'BT-12',
          routeName: 'Bathinda Local Loop',
          estimatedArrival: '8 min',
          occupancy: 'low',
          passengerCount: 18,
          maxCapacity: 38,
          isLive: true
        }
      ]
    },
    {
      id: '2',
      name: 'New Bus Stand Bathinda',
      distance: '350m',
      walkingTime: '5 min',
      totalPassengersWaiting: 25,
      accessibilityFeatures: ['Wheelchair Access'],
      arrivals: [
        {
          routeNumber: 'BT-01',
          routeName: 'Bathinda - Patiala Express',
          estimatedArrival: '12 min',
          occupancy: 'high',
          passengerCount: 42,
          maxCapacity: 50,
          delay: 2,
          isLive: true
        }
      ]
    },
    {
      id: '3',
      name: 'Mall Road Junction',
      distance: '480m',
      walkingTime: '6 min',
      totalPassengersWaiting: 12,
      arrivals: [
        {
          routeNumber: 'BT-12',
          routeName: 'Bathinda Local Loop',
          estimatedArrival: '15 min',
          occupancy: 'medium',
          passengerCount: 25,
          maxCapacity: 38,
          isLive: true
        }
      ]
    }
  ]);

  const [lastUpdate, setLastUpdate] = useState(Date.now());
  const [updatingStops, setUpdatingStops] = useState<Set<string>>(new Set());

  // Simulate real-time updates for arrivals and passenger counts
  useEffect(() => {
    const interval = setInterval(() => {
      setStops(prevStops => 
        prevStops.map(stop => {
          const shouldUpdate = Math.random() < 0.4; // 40% chance per stop
          
          if (!shouldUpdate) return stop;

          // Mark stop as updating
          setUpdatingStops(prev => new Set(prev).add(stop.id));
          setTimeout(() => {
            setUpdatingStops(prev => {
              const newSet = new Set(prev);
              newSet.delete(stop.id);
              return newSet;
            });
          }, 1500);

          // Update arrivals
          const updatedArrivals = stop.arrivals.map(arrival => {
            let newETA = arrival.estimatedArrival;
            let newPassengerCount = arrival.passengerCount;
            let newOccupancy = arrival.occupancy;

            // Update ETA (decrease over time or slight adjustments)
            if (Math.random() < 0.6) {
              const currentMinutes = parseInt(arrival.estimatedArrival);
              const newMinutes = Math.max(1, currentMinutes + (Math.random() < 0.7 ? -1 : 1));
              newETA = `${newMinutes} min`;
            }

            // Update passenger count and occupancy
            if (Math.random() < 0.3) {
              const change = Math.floor((Math.random() - 0.5) * 6);
              newPassengerCount = Math.max(5, Math.min(arrival.maxCapacity, arrival.passengerCount + change));
              
              const occupancyRatio = newPassengerCount / arrival.maxCapacity;
              if (occupancyRatio < 0.4) newOccupancy = 'low';
              else if (occupancyRatio < 0.75) newOccupancy = 'medium';
              else newOccupancy = 'high';
            }

            return {
              ...arrival,
              estimatedArrival: newETA,
              passengerCount: newPassengerCount,
              occupancy: newOccupancy
            };
          });

          // Update passengers waiting at stop
          const waitingChange = Math.floor((Math.random() - 0.5) * 8);
          const newWaitingCount = Math.max(5, Math.min(50, (stop.totalPassengersWaiting || 0) + waitingChange));

          return {
            ...stop,
            arrivals: updatedArrivals,
            totalPassengersWaiting: newWaitingCount
          };
        })
      );
      setLastUpdate(Date.now());
    }, 3500 + Math.random() * 1500); // Update every 3.5-5 seconds

    return () => clearInterval(interval);
  }, []);

  const getOccupancyColor = (occupancy: string) => {
    switch (occupancy) {
      case 'high': return 'text-red-600 border-red-200 bg-red-50';
      case 'medium': return 'text-yellow-600 border-yellow-200 bg-yellow-50';
      case 'low': return 'text-green-600 border-green-200 bg-green-50';
      default: return 'text-gray-600 border-gray-200 bg-gray-50';
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with live indicator */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold">Nearby Stops</h3>
          <div className="flex items-center gap-1">
            <Activity className="w-4 h-4 text-green-600" />
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          </div>
        </div>
        <div className="text-sm text-muted-foreground">
          Updated {Math.floor((Date.now() - lastUpdate) / 1000)}s ago
        </div>
      </div>

      {/* Stops List */}
      <div className="space-y-4">
        {stops.map((stop) => {
          const isUpdating = updatingStops.has(stop.id);
          
          return (
            <div 
              key={stop.id} 
              className={`bg-card border border-border rounded-lg p-4 space-y-4 transition-all duration-300 relative overflow-hidden ${
                isUpdating ? 'ring-2 ring-blue-400 ring-opacity-50' : ''
              }`}
            >
              {/* Update indicator */}
              {isUpdating && (
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 animate-pulse" />
              )}

              {/* Stop Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium">{stop.name}</h4>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>{stop.distance} away</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <Navigation className="w-3 h-3" />
                        <span>{stop.walkingTime} walk</span>
                      </div>
                    </div>
                    {stop.accessibilityFeatures && (
                      <div className="flex gap-1 mt-1">
                        {stop.accessibilityFeatures.map((feature, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                
                {/* Passengers waiting indicator */}
                {stop.totalPassengersWaiting && (
                  <div className={`text-right transition-all duration-300 ${isUpdating ? 'scale-110' : ''}`}>
                    <div className="flex items-center gap-1 text-sm">
                      <Users className="w-4 h-4 text-muted-foreground" />
                      <span className="font-medium">{stop.totalPassengersWaiting}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">waiting</div>
                  </div>
                )}
              </div>

              {/* Live Arrivals */}
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <h5 className="font-medium text-sm">Live Arrivals</h5>
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                </div>
                
                {stop.arrivals.length > 0 ? (
                  <div className="space-y-2">
                    {stop.arrivals.map((arrival, idx) => (
                      <div 
                        key={idx} 
                        className="flex items-center justify-between p-3 bg-accent/50 rounded-lg transition-all duration-300"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white text-xs font-bold">
                            {arrival.routeNumber}
                          </div>
                          <div>
                            <div className="text-sm font-medium">{arrival.routeName}</div>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <span>{arrival.passengerCount}/{arrival.maxCapacity} passengers</span>
                              {arrival.delay && (
                                <Badge variant="outline" className="text-orange-600 border-orange-200">
                                  +{arrival.delay}min delay
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        
                        <div className="text-right">
                          <div className={`flex items-center gap-1 font-medium transition-all duration-300 ${
                            isUpdating ? 'scale-110 text-blue-600' : ''
                          }`}>
                            <Clock className="w-4 h-4" />
                            <span>{arrival.estimatedArrival}</span>
                          </div>
                          <Badge 
                            variant="outline" 
                            className={`text-xs ${getOccupancyColor(arrival.occupancy)} transition-colors duration-300`}
                          >
                            {arrival.occupancy} occupancy
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-4 text-muted-foreground text-sm">
                    No buses scheduled in the next 30 minutes
                  </div>
                )}
              </div>

              {/* Live activity indicator */}
              <div className="flex items-center justify-between pt-2 border-t border-border text-xs text-muted-foreground">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                  <span>Live tracking active</span>
                </div>
                <div className="flex items-center gap-1">
                  <TrendingUp className="w-3 h-3 text-green-600" />
                  <span>Real-time updates</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h4 className="font-medium mb-2">Quick Actions</h4>
        <div className="grid grid-cols-2 gap-2">
          <button className="text-sm bg-primary text-primary-foreground py-2 px-3 rounded-lg hover:bg-primary/90 transition-colors">
            Set Stop Alert
          </button>
          <button className="text-sm border border-border py-2 px-3 rounded-lg hover:bg-accent transition-colors">
            Share Location
          </button>
        </div>
      </div>
    </div>
  );
}