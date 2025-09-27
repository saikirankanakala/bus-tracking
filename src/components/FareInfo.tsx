import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { IndianRupee, Percent, Clock, Users } from "lucide-react";

interface FareInfoProps {
  routeNumber: string;
  routeName: string;
  baseFare: number;
  maxFare: number;
  discounts?: {
    type: string;
    percentage: number;
    description: string;
  }[];
  peakHourSurcharge?: number;
  specialOffers?: string[];
}

export function FareInfo({ 
  routeNumber, 
  routeName, 
  baseFare, 
  maxFare, 
  discounts = [], 
  peakHourSurcharge,
  specialOffers = []
}: FareInfoProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <IndianRupee className="w-5 h-5" />
          Fare Information - {routeNumber}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-3">
            <div className="text-sm text-muted-foreground">Minimum Fare</div>
            <div className="flex items-center gap-1">
              <IndianRupee className="w-4 h-4" />
              <span className="text-lg font-semibold">{baseFare}</span>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/20 rounded-lg p-3">
            <div className="text-sm text-muted-foreground">Maximum Fare</div>
            <div className="flex items-center gap-1">
              <IndianRupee className="w-4 h-4" />
              <span className="text-lg font-semibold">{maxFare}</span>
            </div>
          </div>
        </div>

        {peakHourSurcharge && (
          <div className="bg-yellow-50 dark:bg-yellow-950/20 rounded-lg p-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock className="w-4 h-4" />
              <span className="text-sm font-medium">Peak Hour Surcharge</span>
            </div>
            <div className="text-sm text-muted-foreground">
              Additional ₹{peakHourSurcharge} during 7-9 AM & 6-8 PM
            </div>
          </div>
        )}

        {discounts.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Percent className="w-4 h-4" />
              <span className="font-medium">Available Discounts</span>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {discounts.map((discount, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-accent rounded-lg">
                  <div>
                    <div className="font-medium text-sm">{discount.type}</div>
                    <div className="text-xs text-muted-foreground">{discount.description}</div>
                  </div>
                  <Badge variant="secondary">{discount.percentage}% OFF</Badge>
                </div>
              ))}
            </div>
          </div>
        )}

        {specialOffers.length > 0 && (
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4" />
              <span className="font-medium">Special Offers</span>
            </div>
            <div className="space-y-2">
              {specialOffers.map((offer, index) => (
                <div key={index} className="p-2 bg-primary/10 rounded-lg">
                  <div className="text-sm">{offer}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="text-xs text-muted-foreground pt-2 border-t">
          Fares are calculated based on distance traveled. Exact fare will be displayed before boarding.
        </div>
      </CardContent>
    </Card>
  );
}