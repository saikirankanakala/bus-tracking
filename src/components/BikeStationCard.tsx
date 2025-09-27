import { Bike, MapPin, Clock, IndianRupee, AlertCircle } from "lucide-react";
import { Badge } from "./ui/badge";
import { BikeStation } from "../types/transport";

interface BikeStationCardProps extends BikeStation {}

export function BikeStationCard({
  id,
  name,
  location,
  availableBikes,
  totalDocks,
  status,
  distance,
  pricing
}: BikeStationCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700';
      case 'maintenance': return 'bg-yellow-100 text-yellow-700';
      case 'full': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'active': return 'Active';
      case 'maintenance': return 'Maintenance';
      case 'full': return 'Full';
      default: return 'Unknown';
    }
  };

  const getAvailabilityColor = () => {
    const percentage = (availableBikes / totalDocks) * 100;
    if (percentage > 50) return 'text-green-600';
    if (percentage > 20) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-card border border-border rounded-lg p-4 space-y-3 hover:shadow-md transition-shadow cursor-pointer">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-medium">{name}</h3>
            <div className="flex items-center gap-1 text-sm text-muted-foreground">
              <MapPin className="w-3 h-3" />
              <span>{location}</span>
            </div>
          </div>
        </div>
        
        <Badge variant="secondary" className={getStatusColor()}>
          {getStatusText()}
        </Badge>
      </div>

      {/* Availability */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-center">
            <div className={`font-bold ${getAvailabilityColor()}`}>
              {availableBikes}
            </div>
            <div className="text-xs text-muted-foreground">Available</div>
          </div>
          <div className="text-center">
            <div className="font-bold text-muted-foreground">
              {totalDocks - availableBikes}
            </div>
            <div className="text-xs text-muted-foreground">Docks Free</div>
          </div>
        </div>
        
        <div className="flex items-center gap-1 text-sm font-medium">
          <MapPin className="w-4 h-4" />
          <span>{distance}</span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div 
          className="bg-purple-500 h-2 rounded-full transition-all"
          style={{ width: `${(availableBikes / totalDocks) * 100}%` }}
        />
      </div>

      {/* Pricing */}
      <div className="flex items-center justify-between pt-2 border-t border-border">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <IndianRupee className="w-3 h-3" />
          <span>From ₹{pricing.hourly}/hr</span>
        </div>
        
        {status === 'maintenance' && (
          <div className="flex items-center gap-1 text-xs text-yellow-600">
            <AlertCircle className="w-3 h-3" />
            <span>Under maintenance</span>
          </div>
        )}
        
        {status === 'full' && (
          <div className="flex items-center gap-1 text-xs text-red-600">
            <AlertCircle className="w-3 h-3" />
            <span>No bikes available</span>
          </div>
        )}
      </div>
    </div>
  );
}