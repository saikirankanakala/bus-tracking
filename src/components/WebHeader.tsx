import { MapPin, Bell, Search, Menu } from "lucide-react";
import { Input } from "./ui/input";
import { ThemeToggle } from "./ThemeToggle";

interface WebHeaderProps {
  currentLocation?: string;
  hasAlerts?: boolean;
  onMenuClick?: () => void;
}

export function WebHeader({ 
  currentLocation = "Downtown",
  hasAlerts = true,
  onMenuClick
}: WebHeaderProps) {
  return (
    <header className="bg-background border-b border-border px-6 py-4 sticky top-0 z-10">
      <div className="flex items-center justify-between">
        {/* Left Section - Location & Menu */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onMenuClick}
            className="lg:hidden p-2 hover:bg-accent rounded-lg transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <h2 className="font-medium">Current Location</h2>
              <p className="text-sm text-muted-foreground">{currentLocation}</p>
            </div>
          </div>
        </div>

        {/* Center Section - Search */}
        <div className="flex-1 max-w-md mx-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search routes, stops, or destinations..."
              className="pl-10"
            />
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 bg-green-50 dark:bg-green-950 rounded-lg">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-700 dark:text-green-300">Live</span>
          </div>
          
          <ThemeToggle />
          
          <button className="p-2 hover:bg-accent rounded-lg transition-colors relative">
            <Bell className="w-5 h-5" />
            {hasAlerts && (
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-destructive rounded-full border-2 border-background"></div>
            )}
          </button>
          
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-medium text-sm">CT</span>
          </div>
        </div>
      </div>
    </header>
  );
}