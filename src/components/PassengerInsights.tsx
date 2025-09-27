import { TrendingUp, Users, UserMinus, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

export function PassengerInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5" />
          Smart Boarding Insights
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-green-50 dark:bg-green-950 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Users className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-700 dark:text-green-300">Best Time</span>
            </div>
            <p className="text-xs text-green-600 dark:text-green-400">Board after Ganpati Tower for comfortable seating</p>
          </div>
          
          <div className="bg-blue-50 dark:bg-blue-950 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <UserMinus className="w-4 h-4 text-blue-600" />
              <span className="text-sm font-medium text-blue-700 dark:text-blue-300">Peak Alighting</span>
            </div>
            <p className="text-xs text-blue-600 dark:text-blue-400">Most passengers get off at Patiala Main (18 people)</p>
          </div>
          
          <div className="bg-purple-50 dark:bg-purple-950 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4 text-purple-600" />
              <span className="text-sm font-medium text-purple-700 dark:text-purple-300">Live Updates</span>
            </div>
            <p className="text-xs text-purple-600 dark:text-purple-400">Passenger counts update every 30 seconds</p>
          </div>
        </div>
        
        <div className="border-t pt-3">
          <p className="text-xs text-muted-foreground">
            💡 <strong>Pro tip:</strong> Check passenger alighting data to find the best stops to board for guaranteed seating.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}