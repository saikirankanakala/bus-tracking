import { Home, Route, Map, MapPin, User } from "lucide-react";

interface TransportBottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function TransportBottomNav({ activeTab, onTabChange }: TransportBottomNavProps) {
  const tabs = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'routes', icon: Route, label: 'Routes' },
    { id: 'map', icon: Map, label: 'Live Map' },
    { id: 'nearby', icon: MapPin, label: 'Nearby' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border">
      <div className="max-w-md mx-auto flex items-center justify-around py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center p-2 transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs mt-1">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}