import { Clock, MapPin, AlertTriangle, Navigation, IndianRupee, Bus, Users } from "lucide-react";
import { Badge } from "./ui/badge";
import { TransportType } from "../types/transport";

interface RouteCardProps {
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
  transportType: TransportType;
  frequency?: string;
  capacity?: number;
}

export function RouteCard({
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
  transportType,
  frequency,
  capacity
}: RouteCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'ontime': return 'bg-green-500';
      case 'delayed': return 'bg-yellow-500';
      case 'cancelled': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getOccupancyColor = () => {
    switch (occupancy) {
      case 'low': return 'bg-green-100 text-green-700';
      case 'medium': return 'bg-yellow-100 text-yellow-700';
      case 'high': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getTransportIcon = () => Bus;
  const getTransportLabel = () => 'Bus';

  const TransportIcon = getTransportIcon();

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow cursor-pointer">
      {/* Transport Type Badge */}
      <div className="flex items-center justify-between">
        <Badge variant="outline" className="text-xs">
          <TransportIcon className="w-3 h-3 mr-1" style={{ color }} />
          {getTransportLabel()}
        </Badge>
        {frequency && (
          <span className="text-xs text-muted-foreground">{frequency}</span>
        )}
      </div>

      {/* Route Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div 
            className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold"
            style={{ backgroundColor: color }}
          >
            {routeNumber}
          </div>
          <div>
            <h3 className="font-medium">{routeName}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Navigation className="w-3 h-3" />
              <span>{destination}</span>
            </div>
          </div>
        </div>
        
        <Badge variant="secondary" className={getOccupancyColor()}>
          {occupancy === 'low' ? 'Low' : occupancy === 'medium' ? 'Medium' : 'High'} capacity
        </Badge>
      </div>

      {/* Status and Timing */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${getStatusColor()}`}></div>
          <span className="text-sm capitalize">{status}</span>
          {delay > 0 && (
            <div className="flex items-center gap-1 text-orange-600">
              <AlertTriangle className="w-3 h-3" />
              <span className="text-xs">+{delay} min</span>
            </div>
          )}
        </div>
        
        {nextArrival && (
          <div className="flex items-center gap-1 text-sm font-medium">
            <Clock className="w-4 h-4" />
            <span>{nextArrival}</span>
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

          {/* Capacity Information */}
          {capacity && (
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <Users className="w-3 h-3" />
              <span>{capacity} seats</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}