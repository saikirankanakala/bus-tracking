import { Home, Route, Map, MapPin, User, Settings, Bus, IndianRupee } from "lucide-react";

interface WebSidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function WebSidebar({ activeTab, onTabChange }: WebSidebarProps) {
  const navigation = [
    { id: 'home', icon: Home, label: 'Dashboard' },
    { id: 'routes', icon: Route, label: 'All Routes' },
    { id: 'map', icon: Map, label: 'Live Map' },
    { id: 'nearby', icon: MapPin, label: 'Nearby Stops' },
    { id: 'pricing', icon: IndianRupee, label: 'Fares & Pricing' },
  ];

  const secondary = [
    { id: 'profile', icon: User, label: 'Profile' },
    { id: 'settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-card border-r border-border h-screen sticky top-0 flex flex-col">
      {/* Logo/Brand */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Route className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="font-semibold">CityTransit</h1>
            <p className="text-sm text-muted-foreground">Live Tracking</p>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                  isActive 
                    ? 'bg-primary text-primary-foreground' 
                    : 'hover:bg-accent hover:text-accent-foreground'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Bus Service Info */}
        <div className="mt-8 pt-4 border-t border-border">
          <h3 className="px-3 py-2 font-medium text-muted-foreground">Service</h3>
          <div className="space-y-1">
            <div className="w-full flex items-center gap-3 px-3 py-2 rounded-lg bg-accent text-accent-foreground" style={{ borderLeft: '3px solid #2563eb' }}>
              <Bus className="w-4 h-4" style={{ color: '#2563eb' }} />
              <span className="text-sm">Bus Network</span>
              <div className="ml-auto w-2 h-2 bg-primary rounded-full" />
            </div>
          </div>
        </div>

        {/* Secondary Navigation */}
        <div className="mt-8 pt-4 border-t border-border">
          <div className="space-y-1">
            {secondary.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors text-left ${
                    isActive 
                      ? 'bg-primary text-primary-foreground' 
                      : 'hover:bg-accent hover:text-accent-foreground'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Live Status */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-2 px-3 py-2 bg-green-50 dark:bg-green-950 rounded-lg">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm font-medium text-green-700 dark:text-green-300">Live Data Active</span>
        </div>
      </div>
    </aside>
  );
}