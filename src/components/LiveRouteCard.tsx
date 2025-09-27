import { useState, useEffect } from "react";
import { Clock, MapPin, AlertTriangle, Navigation, IndianRupee, Bus, Users, TrendingUp, Activity } from "lucide-react";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";

interface LiveRouteCardProps {
  routeNumber: string;
  routeName: string;
  destination: string;
  nextArrival?: string;
  delay?: number;
  status: 'ontime' | 'delayed' | 'cancelled';
  occupancy?: 'low' | 'medium' | 'high';
  color?: string;
  baseFare?: number;
  maxFare?: number;
  frequency?: string;
  capacity?: number;
  passengerCount?: number;
  onRouteClick?: () => void;
}

export function LiveRouteCard({
  routeNumber,
  routeName,
  destination,
  nextArrival,
  delay = 0,
  status,
  occupancy = 'medium',
  color = '#2563eb',
  baseFare,
  maxFare,
  frequency,
  capacity = 50,
  passengerCount = 25,
  onRouteClick
}: LiveRouteCardProps) {
  const [animatedArrival, setAnimatedArrival] = useState(nextArrival);
  const [animatedPassengers, setAnimatedPassengers] = useState(passengerCount);
  const [animatedOccupancy, setAnimatedOccupancy] = useState(occupancy);
  const [isUpdating, setIsUpdating] = useState(false);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate arrival time updates
      if (animatedArrival && Math.random() < 0.4) {
        const currentMinutes = parseInt(animatedArrival);
        const newMinutes = Math.max(1, currentMinutes + (Math.random() < 0.5 ? -1 : 1));
        setAnimatedArrival(`${newMinutes} min`);
        setIsUpdating(true);
        setTimeout(() => setIsUpdating(false), 1000);
      }

      // Simulate passenger count changes
      if (Math.random() < 0.3) {
        const change = Math.floor((Math.random() - 0.5) * 8);
        const newCount = Math.max(5, Math.min(capacity, animatedPassengers + change));
        setAnimatedPassengers(newCount);
        
        // Update occupancy based on passenger count
        const occupancyRatio = newCount / capacity;
        let newOccupancy: 'low' | 'medium' | 'high';
        if (occupancyRatio < 0.4) newOccupancy = 'low';
        else if (occupancyRatio < 0.75) newOccupancy = 'medium';
        else newOccupancy = 'high';
        
        if (newOccupancy !== animatedOccupancy) {
          setAnimatedOccupancy(newOccupancy);
          setIsUpdating(true);
          setTimeout(() => setIsUpdating(false), 1000);
        }
      }
    }, 3000 + Math.random() * 2000); // Random interval between 3-5 seconds

    return () => clearInterval(interval);
  }, [animatedArrival, animatedPassengers, animatedOccupancy, capacity]);

  const getStatusColor = () => {
    switch (status) {
      case 'ontime': return 'bg-green-500';
      case 'delayed': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getOccupancyColor = () => {
    switch (animatedOccupancy) {
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const getOccupancyProgress = () => {
    return (animatedPassengers / capacity) * 100;
  };

  const getOccupancyProgressColor = () => {
    const ratio = animatedPassengers / capacity;
    if (ratio < 0.4) return 'bg-green-500';
    if (ratio < 0.75) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div 
      className={`bg-card border border-border rounded-lg p-4 space-y-3 hover:shadow-md transition-all duration-300 cursor-pointer relative overflow-hidden ${
        isUpdating ? 'ring-2 ring-blue-400 ring-opacity-50' : ''
      }`}
      onClick={onRouteClick}
    >
      {/* Real-time update indicator */}
      {isUpdating && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 animate-pulse" />
      )}

      {/* Live indicator */}
      <div className="absolute top-2 right-2">
        <div className="flex items-center gap-1 text-xs text-green-600">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <Activity className="w-3 h-3" />
        </div>
      </div>

      {/* Transport Type Badge */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-xs">
          <Bus className="w-3 h-3 mr-1" style={{ color }} />
          Bus
        </Badge>
        {frequency && (
          <span className="text-xs text-muted-foreground">{frequency}</span>
        )}
      </div>

      {/* Route Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold relative"
            style={{ backgroundColor: color }}
          >
            {routeNumber}
            {/* Subtle pulse animation for active routes */}
            <div className="absolute inset-0 rounded-lg bg-white opacity-20 animate-ping" />
          </div>
          <div>
            <h3 className="font-medium">{routeName}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Navigation className="w-3 h-3" />
              <span>{destination}</span>
            </div>
          </div>
        </div>
        
        <div className="text-right space-y-1">
          <Badge variant="secondary" className={`${getOccupancyColor()} transition-colors duration-300`}>
            {animatedOccupancy === 'low' ? 'Low' : animatedOccupancy === 'medium' ? 'Medium' : 'High'} capacity
          </Badge>
          <div className="text-xs text-muted-foreground">
            {animatedPassengers}/{capacity} passengers
          </div>
        </div>
      </div>

      {/* Live Occupancy Progress */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>Occupancy</span>
          <span>{Math.round(getOccupancyProgress())}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-1.5">
          <div 
            className={`h-1.5 rounded-full transition-all duration-500 ${getOccupancyProgressColor()}`}
            style={{ width: `${getOccupancyProgress()}%` }}
          />
        </div>
      </div>

      {/* Status and Timing */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()} ${status === 'ontime' ? 'animate-pulse' : ''}`}></div>
          <span className="text-sm capitalize">{status}</span>
          {delay > 0 && (
            <div className="flex items-center gap-1 text-orange-600 animate-pulse">
              <AlertTriangle className="w-3 h-3" />
              <span className="text-xs">+{delay} min</span>
            </div>
          )}
        </div>
        
        {animatedArrival && (
          <div className={`flex items-center gap-1 text-sm font-medium transition-all duration-300 ${
            isUpdating ? 'scale-110 text-blue-600' : ''
          }`}>
            <Clock className="w-4 h-4" />
            <span>{animatedArrival}</span>
          </div>
        )}
      </div>

      {/* Additional Info */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-4">
          {/* Fare Information */}
          {(baseFare || maxFare) && (
            <div className="flex items-center gap-1 text-sm">
              <IndianRupee className="w-3 h-3 text-muted-foreground" />
              <span className="font-medium">
                {baseFare && maxFare ? (
                  `₹${baseFare} - ₹${maxFare}`
                ) : baseFare ? (
                  `₹${baseFare}`
                ) : (
                  `₹${maxFare}`
                )}
              </span>
            </div>
          )}

          {/* Live passenger trend */}
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <TrendingUp className="w-3 h-3 text-green-600" />
            <span className="text-green-600">+3 boarding</span>
          </div>
        </div>

        {/* Real-time status indicator */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
          <span>Live</span>
        </div>
      </div>
    </div>
  );
}