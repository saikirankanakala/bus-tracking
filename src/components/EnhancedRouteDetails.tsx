import { useState, useEffect } from "react";
import { Clock, MapPin, Users, TrendingDown, TrendingUp, Bus, Navigation, Activity, AlertTriangle } from "lucide-react";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface Stop {
  id: string;
  name: string;
  arrivalTime: string;
  isPassed?: boolean;
  isCurrentLocation?: boolean;
  passengersAlighting: number;
  currentOccupancy: number;
  maxCapacity: number;
  fareFromStart: number;
  distanceFromStart: number;
  estimatedDelay?: number;
}

interface EnhancedRouteDetailsProps {
  routeNumber: string;
  routeName: string;
  direction: string;
  currentStop: string;
  nextStop: string;
  estimatedArrival: string;
  stops: Stop[];
}

export function EnhancedRouteDetails({
  routeNumber,
  routeName,
  direction,
  currentStop,
  nextStop,
  estimatedArrival,
  stops: initialStops
}: EnhancedRouteDetailsProps) {
  const [stops, setStops] = useState(initialStops);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [liveUpdates, setLiveUpdates] = useState(true);
  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // Update current time every second
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Simulate real-time stop updates
  useEffect(() => {
    if (!liveUpdates) return;

    const interval = setInterval(() => {
      setStops(prevStops => 
        prevStops.map(stop => {
          // Only update future stops
          if (stop.isPassed) return stop;

          // Simulate passenger alighting changes
          let newAlighting = stop.passengersAlighting;
          if (Math.random() < 0.3) {
            const change = Math.floor((Math.random() - 0.5) * 4);
            newAlighting = Math.max(1, Math.min(20, stop.passengersAlighting + change));
          }

          // Simulate occupancy changes
          let newOccupancy = stop.currentOccupancy;
          if (Math.random() < 0.25) {
            const change = Math.floor((Math.random() - 0.5) * 8);
            newOccupancy = Math.max(5, Math.min(stop.maxCapacity, stop.currentOccupancy + change));
          }

          // Simulate arrival time adjustments (only for upcoming stops)
          let newArrivalTime = stop.arrivalTime;
          let newDelay = stop.estimatedDelay;
          if (Math.random() < 0.2 && !stop.isCurrentLocation) {
            // Parse time and adjust by ±1 minute
            const [time, period] = stop.arrivalTime.split(' ');
            const [hours, minutes] = time.split(':').map(Number);
            
            const adjustment = Math.random() < 0.5 ? -1 : 1;
            let newMinutes = minutes + adjustment;
            let newHours = hours;
            
            if (newMinutes >= 60) {
              newMinutes = 0;
              newHours += 1;
            } else if (newMinutes < 0) {
              newMinutes = 59;
              newHours -= 1;
            }
            
            newArrivalTime = `${newHours}:${newMinutes.toString().padStart(2, '0')} ${period}`;
            newDelay = adjustment > 0 ? (stop.estimatedDelay || 0) + 1 : Math.max(0, (stop.estimatedDelay || 0) - 1);
          }

          return {
            ...stop,
            passengersAlighting: newAlighting,
            currentOccupancy: newOccupancy,
            arrivalTime: newArrivalTime,
            estimatedDelay: newDelay
          };
        })
      );
      setLastUpdate(Date.now());
    }, 4000 + Math.random() * 2000); // Update every 4-6 seconds

    return () => clearInterval(interval);
  }, [liveUpdates]);

  const getOccupancyPercentage = (occupancy: number, capacity: number) => {
    return (occupancy / capacity) * 100;
  };

  const getOccupancyColor = (percentage: number) => {
    if (percentage < 40) return 'bg-green-500';
    if (percentage < 75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const formatTime = (time: Date) => {
    return time.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    });
  };

  return (
    <div className="space-y-6">
      {/* Route Header with Live Status */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">
              {routeNumber}
            </div>
            <div>
              <h1 className="text-2xl font-semibold">{routeName}</h1>
              <p className="text-muted-foreground flex items-center gap-2">
                <Navigation className="w-4 h-4" />
                {direction}
              </p>
            </div>
          </div>
          
          <div className="text-right space-y-2">
            <div className="flex items-center gap-2">
              <Badge variant="default" className="bg-green-500 text-white animate-pulse">
                <Activity className="w-3 h-3 mr-1" />
                Live Tracking
              </Badge>
            </div>
            <div className="text-sm text-muted-foreground">
              Current time: {formatTime(currentTime)}
            </div>
            <div className="text-sm text-muted-foreground">
              Last update: {Math.floor((Date.now() - lastUpdate) / 1000)}s ago
            </div>
          </div>
        </div>

        {/* Current Status */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-accent/50 rounded-lg">
          <div>
            <div className="text-sm text-muted-foreground">Current Stop</div>
            <div className="font-medium">{stops.find(s => s.isCurrentLocation)?.name || 'In transit'}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">Next Stop</div>
            <div className="font-medium">{nextStop}</div>
          </div>
          <div>
            <div className="text-sm text-muted-foreground">ETA</div>
            <div className="font-medium flex items-center gap-1">
              <Clock className="w-4 h-4" />
              {estimatedArrival}
            </div>
          </div>
        </div>
      </div>

      {/* Route Timeline */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold">Route Timeline</h2>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Real-time updates</span>
          </div>
        </div>

        <div className="space-y-4">
          {stops.map((stop, index) => {
            const occupancyPercentage = getOccupancyPercentage(stop.currentOccupancy, stop.maxCapacity);
            const isActive = stop.isCurrentLocation;
            const isCompleted = stop.isPassed;
            
            return (
              <div 
                key={stop.id}
                className={`relative flex gap-4 p-4 rounded-lg transition-all duration-300 ${
                  isActive ? 'bg-blue-50 border-2 border-blue-200 ring-1 ring-blue-300' :
                  isCompleted ? 'bg-gray-50 opacity-75' : 'bg-accent/30'
                }`}
              >
                {/* Timeline Connector */}
                <div className="flex flex-col items-center">
                  <div className={`w-6 h-6 rounded-full border-4 flex items-center justify-center ${
                    isActive ? 'border-blue-500 bg-blue-500 animate-pulse' :
                    isCompleted ? 'border-green-500 bg-green-500' :
                    'border-gray-300 bg-white'
                  }`}>
                    {isActive && <Activity className="w-3 h-3 text-white" />}
                    {isCompleted && <div className="w-2 h-2 bg-white rounded-full" />}
                    {!isActive && !isCompleted && <div className="w-2 h-2 bg-gray-400 rounded-full" />}
                  </div>
                  {index < stops.length - 1 && (
                    <div className={`w-0.5 h-16 ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-300'
                    }`} />
                  )}
                </div>

                {/* Stop Information */}
                <div className="flex-1 space-y-3">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className={`font-medium ${isActive ? 'text-blue-700' : ''}`}>
                        {stop.name}
                      </h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span>{stop.arrivalTime}</span>
                          {stop.estimatedDelay && stop.estimatedDelay > 0 && (
                            <Badge variant="outline" className="text-orange-600 border-orange-200 ml-1">
                              <AlertTriangle className="w-3 h-3 mr-1" />
                              +{stop.estimatedDelay}min
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>{stop.distanceFromStart} km</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium">₹{stop.fareFromStart}</div>
                      <div className="text-xs text-muted-foreground">from start</div>
                    </div>
                  </div>

                  {/* Live Metrics */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Passengers Alighting */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <TrendingDown className="w-4 h-4 text-red-500" />
                        <span className="text-muted-foreground">Alighting:</span>
                        <span className="font-medium text-red-600">{stop.passengersAlighting}</span>
                      </div>
                    </div>

                    {/* Current Occupancy */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-sm">
                        <Users className="w-4 h-4" />
                        <span className="text-muted-foreground">Occupancy:</span>
                        <span className="font-medium">{stop.currentOccupancy}/{stop.maxCapacity}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-500 ${getOccupancyColor(occupancyPercentage)}`}
                          style={{ width: `${occupancyPercentage}%` }}
                        />
                      </div>
                    </div>

                    {/* Capacity Status */}
                    <div className="space-y-2">
                      <div className="text-sm">
                        <Badge 
                          variant="outline" 
                          className={`${
                            occupancyPercentage < 40 ? 'text-green-600 border-green-200 bg-green-50' :
                            occupancyPercentage < 75 ? 'text-yellow-600 border-yellow-200 bg-yellow-50' :
                            'text-red-600 border-red-200 bg-red-50'
                          }`}
                        >
                          {occupancyPercentage < 40 ? 'Low' : 
                           occupancyPercentage < 75 ? 'Medium' : 'High'} Occupancy
                        </Badge>
                      </div>
                    </div>
                  </div>

                  {/* Live Activity Indicator */}
                  {isActive && (
                    <div className="flex items-center gap-2 text-sm text-blue-600">
                      <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                      <span>Bus currently at this stop</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Live Statistics Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <h3 className="font-medium">Total Passengers</h3>
          </div>
          <div className="text-2xl font-semibold">
            {stops.reduce((sum, stop) => sum + stop.currentOccupancy, 0)}
          </div>
          <div className="text-sm text-muted-foreground">across all stops</div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingDown className="w-5 h-5 text-red-600" />
            <h3 className="font-medium">Total Alighting</h3>
          </div>
          <div className="text-2xl font-semibold">
            {stops.reduce((sum, stop) => sum + stop.passengersAlighting, 0)}
          </div>
          <div className="text-sm text-muted-foreground">expected passengers</div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <Bus className="w-5 h-5 text-blue-600" />
            <h3 className="font-medium">Route Progress</h3>
          </div>
          <div className="text-2xl font-semibold">
            {Math.round((stops.filter(s => s.isPassed).length / stops.length) * 100)}%
          </div>
          <div className="text-sm text-muted-foreground">
            {stops.filter(s => s.isPassed).length} of {stops.length} stops
          </div>
        </div>
      </div>
    </div>
  );
}