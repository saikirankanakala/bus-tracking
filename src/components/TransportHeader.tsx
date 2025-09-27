import { MapPin, Bell, Settings, Wifi } from "lucide-react";

interface TransportHeaderProps {
  currentLocation?: string;
  hasAlerts?: boolean;
  isOnline?: boolean;
}

export function TransportHeader({ 
  currentLocation = "Downtown",
  hasAlerts = true,
  isOnline = true 
}: TransportHeaderProps) {
  return (
    <header className="flex items-center justify-between p-4 bg-primary text-primary-foreground sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5" />
          <div>
            <h1 className="font-medium">CityTransit</h1>
            <p className="text-xs opacity-90">{currentLocation}</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center gap-3">
        <div className={`flex items-center gap-1 px-2 py-1 rounded-full text-xs ${
          isOnline ? 'bg-green-500/20 text-green-200' : 'bg-red-500/20 text-red-200'
        }`}>
          <Wifi className="w-3 h-3" />
          <span>{isOnline ? 'Live' : 'Offline'}</span>
        </div>
        
        <button className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors relative">
          <Bell className="w-5 h-5" />
          {hasAlerts && (
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full border-2 border-primary"></div>
          )}
        </button>
        
        <button className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
}