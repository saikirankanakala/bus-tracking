import { Bus, Clock, MapPin, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

interface Stat {
  title: string;
  value: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function DashboardStats() {
  const stats: Stat[] = [
    {
      title: "Active Vehicles",
      value: "24",
      description: "Buses currently in service",
      icon: Bus,
      trend: { value: "+2", isPositive: true }
    },
    {
      title: "Average Delay",
      value: "3.2 min",
      description: "Across all routes",
      icon: Clock,
      trend: { value: "-0.8 min", isPositive: true }
    },
    {
      title: "Service Coverage",
      value: "94%",
      description: "Routes running on schedule",
      icon: TrendingUp,
      trend: { value: "+2%", isPositive: true }
    },
    {
      title: "Active Stops",
      value: "156",
      description: "Stops with live data",
      icon: MapPin,
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.title}
              </CardTitle>
              <Icon className="w-4 h-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center justify-between mt-1">
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                {stat.trend && (
                  <span className={`text-xs font-medium ${
                    stat.trend.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.trend.value}
                  </span>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}