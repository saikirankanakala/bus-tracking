import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Calculator, MapPin, ArrowRight, IndianRupee } from "lucide-react";

interface FareData {
  baseRate: number;
  perKmRate: number;
  discounts: {
    student: number;
    senior: number;
    monthly: number;
  };
}

interface Stop {
  id: string;
  name: string;
  distanceFromStart: number;
}

const stops: Stop[] = [
  { id: "1", name: "Old Bus Stand Fauji Chowk", distanceFromStart: 0 },
  { id: "2", name: "New Bus Stand Bathinda", distanceFromStart: 3.2 },
  { id: "3", name: "Ganpati Tower Bus Stop", distanceFromStart: 8.5 },
  { id: "4", name: "Bibi Wala Bus Stand", distanceFromStart: 15.3 },
  { id: "5", name: "Patiala Main Bus Stand", distanceFromStart: 45.8 },
  { id: "6", name: "Park Plaza Bus Stop", distanceFromStart: 12.1 },
  { id: "7", name: "Elante Mall", distanceFromStart: 18.7 },
  { id: "8", name: "Golewala Bus Stop", distanceFromStart: 6.4 },
  { id: "9", name: "Modern Bus Stand Rajpura", distanceFromStart: 28.9 },
  { id: "10", name: "PRTC Workshop", distanceFromStart: 11.2 }
];

const fareData: FareData = {
  baseRate: 8,
  perKmRate: 1.2,
  discounts: {
    student: 25,
    senior: 30,
    monthly: 20
  }
};

export function FareCalculator() {
  const [fromStop, setFromStop] = useState<string>("");
  const [toStop, setToStop] = useState<string>("");
  const [passengerType, setPassengerType] = useState<string>("regular");
  const [calculatedFare, setCalculatedFare] = useState<number | null>(null);
  const [distance, setDistance] = useState<number | null>(null);

  const calculateFare = () => {
    if (!fromStop || !toStop) return;

    const fromStopData = stops.find(s => s.id === fromStop);
    const toStopData = stops.find(s => s.id === toStop);

    if (!fromStopData || !toStopData) return;

    const travelDistance = Math.abs(toStopData.distanceFromStart - fromStopData.distanceFromStart);
    let baseFare = fareData.baseRate + (travelDistance * fareData.perKmRate);

    // Apply discounts
    if (passengerType === "student") {
      baseFare = baseFare * (1 - fareData.discounts.student / 100);
    } else if (passengerType === "senior") {
      baseFare = baseFare * (1 - fareData.discounts.senior / 100);
    } else if (passengerType === "monthly") {
      baseFare = baseFare * (1 - fareData.discounts.monthly / 100);
    }

    setDistance(travelDistance);
    setCalculatedFare(Math.round(baseFare));
  };

  const resetCalculator = () => {
    setFromStop("");
    setToStop("");
    setPassengerType("regular");
    setCalculatedFare(null);
    setDistance(null);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calculator className="w-5 h-5" />
          Fare Calculator
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm mb-2 block">From Stop</label>
            <Select value={fromStop} onValueChange={setFromStop}>
              <SelectTrigger>
                <SelectValue placeholder="Select departure stop" />
              </SelectTrigger>
              <SelectContent>
                {stops.map((stop) => (
                  <SelectItem key={stop.id} value={stop.id}>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      {stop.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <label className="text-sm mb-2 block">To Stop</label>
            <Select value={toStop} onValueChange={setToStop}>
              <SelectTrigger>
                <SelectValue placeholder="Select destination stop" />
              </SelectTrigger>
              <SelectContent>
                {stops.map((stop) => (
                  <SelectItem key={stop.id} value={stop.id} disabled={stop.id === fromStop}>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      {stop.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <label className="text-sm mb-2 block">Passenger Type</label>
          <Select value={passengerType} onValueChange={setPassengerType}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="regular">Regular Adult</SelectItem>
              <SelectItem value="student">Student (25% off)</SelectItem>
              <SelectItem value="senior">Senior Citizen (30% off)</SelectItem>
              <SelectItem value="monthly">Monthly Pass Holder (20% off)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Button 
            onClick={calculateFare} 
            disabled={!fromStop || !toStop}
            className="flex-1"
          >
            Calculate Fare
          </Button>
          <Button variant="outline" onClick={resetCalculator}>
            Reset
          </Button>
        </div>

        {calculatedFare !== null && distance !== null && (
          <div className="bg-primary/10 rounded-lg p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span>{stops.find(s => s.id === fromStop)?.name}</span>
                <ArrowRight className="w-4 h-4" />
                <span>{stops.find(s => s.id === toStop)?.name}</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">Distance:</span>
                <div>{distance.toFixed(1)} km</div>
              </div>
              <div>
                <span className="text-muted-foreground">Type:</span>
                <div className="capitalize">{passengerType}</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t">
              <span>Total Fare:</span>
              <div className="flex items-center gap-1">
                <IndianRupee className="w-4 h-4" />
                <span className="text-lg font-semibold">{calculatedFare}</span>
              </div>
            </div>

            {passengerType !== "regular" && (
              <Badge variant="secondary" className="w-fit">
                Discount Applied: {fareData.discounts[passengerType as keyof typeof fareData.discounts]}%
              </Badge>
            )}
          </div>
        )}

        <div className="text-xs text-muted-foreground space-y-1">
          <div>Base rate: ₹{fareData.baseRate} + ₹{fareData.perKmRate}/km</div>
          <div>Special discounts available for students, seniors, and monthly pass holders</div>
        </div>
      </CardContent>
    </Card>
  );
}