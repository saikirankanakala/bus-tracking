import { useState } from "react";
import { ThemeProvider } from "./components/ThemeProvider";
import { WebSidebar } from "./components/WebSidebar";
import { WebHeader } from "./components/WebHeader";
import { LiveRouteCard } from "./components/LiveRouteCard";
import { RealTimeLiveMap } from "./components/RealTimeLiveMap";
import { LiveNearbyStops } from "./components/LiveNearbyStops";
import { ServiceAlerts } from "./components/ServiceAlerts";
import { EnhancedRouteDetails } from "./components/EnhancedRouteDetails";
import { DashboardStats } from "./components/DashboardStats";
import { OccupancyLegend } from "./components/OccupancyLegend";
import { LivePassengerInsights } from "./components/LivePassengerInsights";
import { CostDashboard } from "./components/CostDashboard";
import { LiveTransportModeStats } from "./components/LiveTransportModeStats";
import { DarkModeDemo } from "./components/DarkModeDemo";
import { busRoutes } from "./data/multiModalRoutes";

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Punjab route details data
  const routeDetailsData = {
    routeNumber: "BT-01",
    routeName: "Bathinda - Patiala Express",
    direction: "Eastbound to Patiala",
    currentStop: "2",
    nextStop: "New Bus Stand Bathinda",
    estimatedArrival: "5 min",
    stops: [
      { 
        id: "1", 
        name: "Old Bus Stand Fauji Chowk", 
        arrivalTime: "2:30 PM", 
        isPassed: true,
        passengersAlighting: 8,
        currentOccupancy: 35,
        maxCapacity: 50,
        fareFromStart: 12,
        distanceFromStart: 0
      },
      { 
        id: "2", 
        name: "New Bus Stand Bathinda", 
        arrivalTime: "2:35 PM", 
        isCurrentLocation: true,
        passengersAlighting: 12,
        currentOccupancy: 38,
        maxCapacity: 50,
        fareFromStart: 16,
        distanceFromStart: 3.2
      },
      { 
        id: "3", 
        name: "Ganpati Tower Bus Stop", 
        arrivalTime: "2:42 PM",
        passengersAlighting: 6,
        currentOccupancy: 26,
        maxCapacity: 50,
        fareFromStart: 22,
        distanceFromStart: 8.5
      },
      { 
        id: "4", 
        name: "Bibi Wala Bus Stand", 
        arrivalTime: "2:55 PM",
        passengersAlighting: 10,
        currentOccupancy: 20,
        maxCapacity: 50,
        fareFromStart: 30,
        distanceFromStart: 15.3
      },
      { 
        id: "5", 
        name: "Patiala Main Bus Stand", 
        arrivalTime: "3:30 PM",
        passengersAlighting: 10,
        currentOccupancy: 10,
        maxCapacity: 50,
        fareFromStart: 55,
        distanceFromStart: 45.8
      },
    ]
  };

  const renderContent = () => {
    if (selectedRoute) {
      return (
        <div className="space-y-6">
          <button 
            onClick={() => setSelectedRoute(null)}
            className="text-primary hover:underline flex items-center gap-2"
          >
            ← Back to {activeTab === 'routes' ? 'all routes' : 'dashboard'}
          </button>
          <EnhancedRouteDetails {...routeDetailsData} />
        </div>
      );
    }

    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-8">
            <LiveTransportModeStats />
            
            <ServiceAlerts />
            
            <LivePassengerInsights />
            
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2 space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-semibold">Active Bus Routes</h2>
                    <button 
                      onClick={() => setActiveTab('routes')}
                      className="text-sm text-primary hover:underline"
                    >
                      View all routes
                    </button>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {busRoutes.slice(0, 4).map((route) => (
                      <LiveRouteCard 
                        key={route.routeNumber} 
                        {...route} 
                        onRouteClick={() => setSelectedRoute(route.routeNumber)}
                      />
                    ))}
                  </div>
                </div>
                
                <div>
                  <h2 className="text-xl font-semibold mb-6">Real-Time Bus Tracking</h2>
                  <RealTimeLiveMap />
                </div>
              </div>
              
              <div className="space-y-6">
                <LiveNearbyStops />
                <OccupancyLegend />
              </div>
            </div>
          </div>
        );
        
      case 'routes':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold mb-2">All Bus Routes</h2>
              <p className="text-muted-foreground">
                Click on any route to see real-time details and tracking information.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {busRoutes.map((route) => (
                <LiveRouteCard 
                  key={route.routeNumber} 
                  {...route} 
                  onRouteClick={() => setSelectedRoute(route.routeNumber)}
                />
              ))}
            </div>
          </div>
        );
        
      case 'map':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Live Bus Tracking</h2>
              <p className="text-muted-foreground">Real-time locations, routes, and capacity for all active buses</p>
            </div>
            
            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
              <div className="xl:col-span-3">
                <RealTimeLiveMap />
              </div>
              <div className="space-y-4">
                <h3 className="font-medium">Active Buses</h3>
                {busRoutes.slice(0, 4).map((route) => (
                  <LiveRouteCard 
                    key={route.routeNumber} 
                    {...route} 
                    onRouteClick={() => setSelectedRoute(route.routeNumber)}
                  />
                ))}
              </div>
            </div>
          </div>
        );
        
      case 'nearby':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Nearby Bus Stops</h2>
              <p className="text-muted-foreground">Bus stops near your current location</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LiveNearbyStops />
              <div className="space-y-4">
                <OccupancyLegend />
                <div className="space-y-4">
                  <h3 className="font-medium">Quick Actions</h3>
                  <div className="bg-card border border-border rounded-lg p-6 text-center space-y-4">
                    <p className="text-muted-foreground">Find bus stops and routes quickly</p>
                    <div className="space-y-2">
                      <button className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors">
                        Enable Location Services
                      </button>
                      <button className="w-full border border-border py-2 px-4 rounded-lg hover:bg-accent transition-colors">
                        Manual Location Entry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
        
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-semibold">Profile & Preferences</h2>
              <p className="text-muted-foreground">Manage your transit settings and saved routes</p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-medium mb-4">Account Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2">
                    <span>Notifications</span>
                    <span className="text-muted-foreground">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span>Location Services</span>
                    <span className="text-muted-foreground">Enabled</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span>Live Updates</span>
                    <span className="text-muted-foreground">Enabled</span>
                  </div>
                </div>
              </div>
              <div className="bg-card border border-border rounded-lg p-6">
                <h3 className="font-medium mb-4">Favorite Routes</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-6 h-6 bg-blue-500 rounded text-white text-xs flex items-center justify-center font-bold">BT</div>
                    <span className="text-sm">Bathinda - Patiala Express</span>
                  </div>
                  <div className="flex items-center gap-3 py-2">
                    <div className="w-6 h-6 bg-red-500 rounded text-white text-xs flex items-center justify-center font-bold">ZR</div>
                    <span className="text-sm">Zirakpur - Chandigarh</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'pricing':
        return <CostDashboard />;
        
      case 'settings':
        return <DarkModeDemo />;
        
      default:
        return (
          <div className="space-y-8">
            <LiveTransportModeStats />
            <ServiceAlerts />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
                  {busRoutes.slice(0, 4).map((route) => (
                    <LiveRouteCard 
                      key={route.routeNumber} 
                      {...route} 
                      onRouteClick={() => setSelectedRoute(route.routeNumber)}
                    />
                  ))}
                </div>
                <RealTimeLiveMap />
              </div>
              <div>
                <LiveNearbyStops />
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-background flex">
      {/* Sidebar - Desktop */}
      <div className="hidden lg:block">
        <WebSidebar 
          activeTab={activeTab} 
          onTabChange={setActiveTab}
        />
      </div>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <WebSidebar 
              activeTab={activeTab} 
              onTabChange={setActiveTab}
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <WebHeader currentLocation="Bathinda, Punjab" onMenuClick={() => setSidebarOpen(true)} />
        
        <main className="flex-1 p-6 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
    </ThemeProvider>
  );
}