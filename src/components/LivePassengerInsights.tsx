import { useState, useEffect } from "react";
import { TrendingUp, Users, UserMinus, Clock, Activity, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

interface InsightData {
  bestBoardingStop: string;
  peakAlightingStop: string;
  peakAlightingCount: number;
  updateFrequency: string;
  currentTrend: 'increasing' | 'decreasing' | 'stable';
  crowdLevel: 'low' | 'medium' | 'high';
  lastUpdate: number;
}

export function LivePassengerInsights() {
  const [insights, setInsights] = useState<InsightData>({
    bestBoardingStop: "Ganpati Tower",
    peakAlightingStop: "Patiala Main",
    peakAlightingCount: 18,
    updateFrequency: "30 seconds",
    currentTrend: 'stable',
    crowdLevel: 'medium',
    lastUpdate: Date.now()
  });

  const [isUpdating, setIsUpdating] = useState(false);

  // Simulate real-time insights updates
  useEffect(() => {
    const interval = setInterval(() => {
      setIsUpdating(true);
      
      setInsights(prev => {
        const stops = ["Ganpati Tower", "New Bus Stand", "Mall Road", "Railway Station"];
        const alightingStops = ["Patiala Main", "Bathinda Central", "Bus Stand Plaza", "IT Park"];
        const trends: ('increasing' | 'decreasing' | 'stable')[] = ['increasing', 'decreasing', 'stable'];
        const crowdLevels: ('low' | 'medium' | 'high')[] = ['low', 'medium', 'high'];

        return {
          ...prev,
          bestBoardingStop: Math.random() < 0.3 ? stops[Math.floor(Math.random() * stops.length)] : prev.bestBoardingStop,
          peakAlightingStop: Math.random() < 0.25 ? alightingStops[Math.floor(Math.random() * alightingStops.length)] : prev.peakAlightingStop,
          peakAlightingCount: Math.random() < 0.4 ? Math.max(12, Math.min(25, prev.peakAlightingCount + Math.floor((Math.random() - 0.5) * 6))) : prev.peakAlightingCount,
          currentTrend: Math.random() < 0.2 ? trends[Math.floor(Math.random() * trends.length)] : prev.currentTrend,
          crowdLevel: Math.random() < 0.15 ? crowdLevels[Math.floor(Math.random() * crowdLevels.length)] : prev.crowdLevel,
          lastUpdate: Date.now()
        };
      });

      setTimeout(() => setIsUpdating(false), 1200);
    }, 8000 + Math.random() * 4000); // Update every 8-12 seconds

    return () => clearInterval(interval);
  }, []);

  const getTrendIcon = () => {
    switch (insights.currentTrend) {
      case 'increasing': return <TrendingUp className="w-3 h-3 text-green-600" />;
      case 'decreasing': return <TrendingUp className="w-3 h-3 text-red-600 rotate-180" />;
      default: return <Activity className="w-3 h-3 text-blue-600" />;
    }
  };

  const getCrowdLevelColor = () => {
    switch (insights.crowdLevel) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      case 'low': return 'bg-green-100 text-green-700 border-green-200';
    }
  };

  return (
    <Card className={`transition-all duration-300 relative overflow-hidden ${isUpdating ? 'ring-2 ring-blue-400 ring-opacity-50' : ''}`}>
      {/* Update indicator */}
      {isUpdating && (
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-green-500 animate-pulse" />
      )}

      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Smart Boarding Insights
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm text-muted-foreground">Live</span>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Best Boarding Stop */}
          <div className={`bg-green-50 dark:bg-green-950 rounded-lg p-3 transition-all duration-300 ${
            isUpdating ? 'scale-105' : ''
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700 dark:text-green-300">Best Boarding</span>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400">
              Board after <strong>{insights.bestBoardingStop}</strong> for comfortable seating
            </p>
          </div>
          
          {/* Peak Alighting */}
          <div className={`bg-blue-50 dark:bg-blue-950 rounded-lg p-3 transition-all duration-300 ${
            isUpdating ? 'scale-105' : ''
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <UserMinus className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Peak Alighting</span>
            </div>
            <p className="text-xs text-blue-600 dark:text-blue-400">
              Most passengers get off at <strong>{insights.peakAlightingStop}</strong> ({insights.peakAlightingCount} people)
            </p>
          </div>
          
          {/* Live Updates */}
          <div className={`bg-purple-50 dark:bg-purple-950 rounded-lg p-3 transition-all duration-300 ${
            isUpdating ? 'scale-105' : ''
          }`}>
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Live Updates</span>
            </div>
            <p className="text-xs text-purple-600 dark:text-purple-400">
              Passenger counts update every {insights.updateFrequency}
            </p>
          </div>
        </div>

        {/* Current Status Bar */}
        <div className="bg-accent/50 rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium">Current System Status</span>
              {getTrendIcon()}
            </div>
            <Badge variant="outline" className={getCrowdLevelColor()}>
              {insights.crowdLevel.charAt(0).toUpperCase() + insights.crowdLevel.slice(1)} Crowd
            </Badge>
          </div>
          
          <div className="text-xs text-muted-foreground">
            Passenger flow is currently <strong>{insights.currentTrend}</strong> across the network
          </div>
        </div>
        
        {/* Smart Tips */}
        <div className="border-t pt-3 space-y-2">
          <div className="flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <p className="text-xs font-medium">Smart Travel Tips</p>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>• Check passenger alighting data to find the best stops for guaranteed seating</li>
                <li>• Board during off-peak hours (10 AM - 4 PM) for a comfortable journey</li>
                <li>• Peak alighting times: 8-9 AM and 5-7 PM at major stops</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Last Update Info */}
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t">
          <span>Last updated: {Math.floor((Date.now() - insights.lastUpdate) / 1000)}s ago</span>
          <div className="flex items-center gap-1">
            <Activity className="w-3 h-3" />
            <span>Real-time analysis</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}