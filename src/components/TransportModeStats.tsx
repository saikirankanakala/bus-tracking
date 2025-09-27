import { Bus, TrendingUp, Clock, Users } from "lucide-react";

export function TransportModeStats() {
  const busStats = {
    name: 'Buses',
    icon: Bus,
    color: '#2563eb',
    active: 18,
    onTime: 92,
    avgDelay: 3,
    dailyRiders: 15200,
    totalRoutes: 12,
    avgOccupancy: 68
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Active Buses */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
              style={{ backgroundColor: busStats.color }}
            >
              <Bus className="w-4 h-4" />
            </div>
            <span className="font-medium">Active Buses</span>
          </div>
        </div>
        <div className="text-2xl font-semibold">{busStats.active}</div>
        <div className="text-sm text-muted-foreground">
          Across {busStats.totalRoutes} routes
        </div>
      </div>

      {/* On Time Performance */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <span className="font-medium">On Time</span>
          </div>
        </div>
        <div className="text-2xl font-semibold text-green-600">{busStats.onTime}%</div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="h-2 rounded-full bg-green-600 transition-all"
            style={{ width: `${busStats.onTime}%` }}
          />
        </div>
      </div>

      {/* Average Delay */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-orange-600" />
            <span className="font-medium">Avg Delay</span>
          </div>
        </div>
        <div className="text-2xl font-semibold">{busStats.avgDelay} min</div>
        <div className="text-sm text-muted-foreground">
          {busStats.avgOccupancy}% avg occupancy
        </div>
      </div>

      {/* Daily Riders */}
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            <span className="font-medium">Daily Riders</span>
          </div>
        </div>
        <div className="text-2xl font-semibold">{busStats.dailyRiders.toLocaleString()}</div>
        <div className="text-sm text-muted-foreground">
          +8% from yesterday
        </div>
      </div>
    </div>
  );
}