import { useState, useEffect } from "react";
import { Bus, TrendingUp, Clock, Users, Activity, AlertTriangle } from "lucide-react";

interface StatItem {
  name: string;
  icon: React.ComponentType<any>;
  color: string;
  value: number;
  unit: string;
  trend?: string;
  isLive?: boolean;
}

export function LiveTransportModeStats() {
  const [stats, setStats] = useState<StatItem[]>([
    {
      name: 'Active Buses',
      icon: Bus,
      color: '#2563eb',
      value: 18,
      unit: '',
      trend: '+2 since morning',
      isLive: true
    },
    {
      name: 'On Time Performance',
      icon: TrendingUp,
      color: '#059669',
      value: 92,
      unit: '%',
      trend: '+3% from yesterday',
      isLive: true
    },
    {
      name: 'Average Delay',
      icon: Clock,
      color: '#ea580c',
      value: 3,
      unit: ' min',
      trend: 'Improving',
      isLive: true
    },
    {
      name: 'Current Passengers',
      icon: Users,
      color: '#7c3aed',
      value: 847,
      unit: '',
      trend: 'Peak hours approaching',
      isLive: true
    }
  ]);

  const [lastUpdateTime, setLastUpdateTime] = useState(Date.now());
  const [updatingStats, setUpdatingStats] = useState<Set<string>>(new Set());

  // Simulate real-time stat updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(prevStats => {
        const newStats = prevStats.map(stat => {
          let newValue = stat.value;
          let newTrend = stat.trend;
          
          // Simulate different update patterns for each stat
          switch (stat.name) {
            case 'Active Buses':
              if (Math.random() < 0.2) { // 20% chance
                newValue = Math.max(15, Math.min(22, stat.value + (Math.random() < 0.5 ? -1 : 1)));
                newTrend = newValue > stat.value ? '+1 bus online' : '-1 bus offline';
              }
              break;
              
            case 'On Time Performance':
              if (Math.random() < 0.3) { // 30% chance
                newValue = Math.max(85, Math.min(98, stat.value + (Math.random() - 0.5) * 4));
                newValue = Math.round(newValue);
                const change = newValue - stat.value;
                if (change > 0) newTrend = `+${change}% improving`;
                else if (change < 0) newTrend = `${change}% declining`;
              }
              break;
              
            case 'Average Delay':
              if (Math.random() < 0.25) { // 25% chance
                newValue = Math.max(1, Math.min(8, stat.value + (Math.random() - 0.5) * 2));
                newValue = Math.round(newValue);
                newTrend = newValue < stat.value ? 'Improving' : 'Delays increasing';
              }
              break;
              
            case 'Current Passengers':
              if (Math.random() < 0.4) { // 40% chance - most dynamic
                const change = (Math.random() - 0.5) * 50;
                newValue = Math.max(400, Math.min(1200, stat.value + change));
                newValue = Math.round(newValue);
                if (change > 10) newTrend = `+${Math.round(change)} boarding`;
                else if (change < -10) newTrend = `${Math.round(change)} alighting`;
                else newTrend = 'Steady flow';
              }
              break;
          }

          // Mark as updating if value changed
          if (newValue !== stat.value) {
            setUpdatingStats(prev => new Set(prev).add(stat.name));
            setTimeout(() => {
              setUpdatingStats(prev => {
                const newSet = new Set(prev);
                newSet.delete(stat.name);
                return newSet;
              });
            }, 1500);
          }

          return {
            ...stat,
            value: newValue,
            trend: newTrend
          };
        });
        
        setLastUpdateTime(Date.now());
        return newStats;
      });
    }, 4000 + Math.random() * 2000); // Update every 4-6 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      {/* Live Status Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-semibold">Live Transit Stats</h2>
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        </div>
        <div className="text-sm text-muted-foreground">
          Updated {Math.floor((Date.now() - lastUpdateTime) / 1000)}s ago
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const IconComponent = stat.icon;
          const isUpdating = updatingStats.has(stat.name);
          
          return (
            <div 
              key={stat.name}
              className={`bg-card border border-border rounded-lg p-4 space-y-3 transition-all duration-300 relative overflow-hidden ${
                isUpdating ? 'ring-2 ring-blue-400 ring-opacity-50 scale-105' : ''
              }`}
            >
              {/* Update animation bar */}
              {isUpdating && (
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 animate-pulse" />
              )}

              {/* Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white relative"
                    style={{ backgroundColor: stat.color }}
                  >
                    <IconComponent className="w-4 h-4" />
                    {stat.isLive && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border border-white" />
                    )}
                  </div>
                  <span className="font-medium text-sm">{stat.name}</span>
                </div>
                {stat.isLive && (
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                )}
              </div>

              {/* Value */}
              <div className={`transition-all duration-300 ${isUpdating ? 'scale-110' : ''}`}>
                <div className="text-2xl font-semibold" style={{ color: stat.color }}>
                  {stat.value.toLocaleString()}{stat.unit}
                </div>
              </div>

              {/* Trend or additional info */}
              <div className="text-sm text-muted-foreground">
                {stat.trend}
              </div>

              {/* Performance indicator */}
              {stat.name === 'On Time Performance' && (
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      stat.value >= 95 ? 'bg-green-500' : 
                      stat.value >= 85 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${stat.value}%` }}
                  />
                </div>
              )}

              {/* Current passengers capacity indicator */}
              {stat.name === 'Current Passengers' && (
                <div className="space-y-1">
                  <div className="text-xs text-muted-foreground flex justify-between">
                    <span>System Capacity</span>
                    <span>{Math.round((stat.value / 1500) * 100)}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        stat.value > 1200 ? 'bg-red-500' :
                        stat.value > 900 ? 'bg-yellow-500' : 'bg-green-500'
                      }`}
                      style={{ width: `${Math.min(100, (stat.value / 1500) * 100)}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Alert indicators */}
              {stat.name === 'Average Delay' && stat.value > 5 && (
                <div className="flex items-center gap-1 text-orange-600 text-xs">
                  <AlertTriangle className="w-3 h-3" />
                  <span>Service disruption detected</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* System Status Summary */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="font-medium">System Status: Operational</span>
          </div>
          <div className="text-sm text-muted-foreground">
            All systems functioning normally
          </div>
        </div>
      </div>
    </div>
  );
}