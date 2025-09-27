import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { FareCalculator } from "./FareCalculator";
import { FareInfo } from "./FareInfo";
import { PricingCard } from "./PricingCard";
import { IndianRupee, TrendingDown, Clock, Users } from "lucide-react";

export function CostDashboard() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  const monthlyPlans = [
    {
      title: "Student Pass",
      price: 300,
      period: "month",
      description: "Perfect for daily student commutes",
      features: [
        "Unlimited rides on all routes",
        "25% discount on single tickets",
        "Priority boarding during peak hours",
        "Valid ID required for verification"
      ],
      validRoutes: ["All Routes"],
      savings: "₹450/month",
      isPopular: false
    },
    {
      title: "Regular Monthly",
      price: 850,
      period: "month", 
      description: "Best value for regular commuters",
      features: [
        "Unlimited rides on all routes",
        "Free transfers within 2 hours",
        "Reserved seating preference",
        "Mobile app integration"
      ],
      validRoutes: ["All Routes"],
      savings: "₹350/month",
      isPopular: true
    },
    {
      title: "Senior Citizen",
      price: 450,
      period: "month",
      description: "Special rates for senior citizens",
      features: [
        "Unlimited rides on all routes", 
        "30% discount on single tickets",
        "Priority seating",
        "Free companion on weekends"
      ],
      validRoutes: ["All Routes"],
      savings: "₹550/month",
      isPopular: false
    }
  ];

  const routeFares = [
    {
      routeNumber: "BT-01",
      routeName: "Bathinda - Patiala Express",
      baseFare: 12,
      maxFare: 55,
      discounts: [
        { type: "Student", percentage: 25, description: "Valid student ID required" },
        { type: "Senior Citizen", percentage: 30, description: "60+ years with ID proof" },
        { type: "Monthly Pass", percentage: 20, description: "All monthly pass holders" }
      ],
      peakHourSurcharge: 5,
      specialOffers: [
        "Weekend family discount: Buy 3 tickets, get 1 free",
        "Group booking (10+): 15% off total fare"
      ]
    },
    {
      routeNumber: "ZR-15", 
      routeName: "Zirakpur - Chandigarh",
      baseFare: 8,
      maxFare: 22,
      discounts: [
        { type: "Student", percentage: 25, description: "Valid student ID required" },
        { type: "Senior Citizen", percentage: 30, description: "60+ years with ID proof" }
      ],
      specialOffers: [
        "Mall shuttle special: ₹15 return ticket to Elante Mall"
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-2">Cost & Pricing</h2>
        <p className="text-muted-foreground">Affordable fares and flexible payment options</p>
      </div>

      <Tabs defaultValue="calculator" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="calculator">Fare Calculator</TabsTrigger>
          <TabsTrigger value="routes">Route Fares</TabsTrigger>
          <TabsTrigger value="passes">Monthly Passes</TabsTrigger>
          <TabsTrigger value="savings">Savings Tips</TabsTrigger>
        </TabsList>

        <TabsContent value="calculator">
          <FareCalculator />
        </TabsContent>

        <TabsContent value="routes" className="space-y-4">
          {routeFares.map((route) => (
            <FareInfo key={route.routeNumber} {...route} />
          ))}
        </TabsContent>

        <TabsContent value="passes">
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h3 className="text-lg font-medium">Monthly Travel Passes</h3>
              <p className="text-muted-foreground">Save money with our affordable monthly passes</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {monthlyPlans.map((plan) => (
                <PricingCard
                  key={plan.title}
                  {...plan}
                  onSelect={() => setSelectedPlan(plan.title)}
                />
              ))}
            </div>

            {selectedPlan && (
              <div className="bg-primary/10 rounded-lg p-4">
                <p className="text-center text-sm">
                  You selected the <strong>{selectedPlan}</strong> plan. Visit any PRTC office or use our mobile app to purchase.
                </p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="savings" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingDown className="w-5 h-5" />
                  Money Saving Tips
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-medium">Choose Off-Peak Hours</h4>
                  <p className="text-sm text-muted-foreground">
                    Travel before 7 AM or after 8 PM to avoid peak hour surcharges of ₹5 per trip.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Monthly Passes</h4>
                  <p className="text-sm text-muted-foreground">
                    Save up to ₹550/month with our monthly passes compared to daily tickets.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Group Bookings</h4>
                  <p className="text-sm text-muted-foreground">
                    Get 15% off when booking for 10 or more passengers on the same route.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  Special Discounts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <h4 className="font-medium">Student Discount</h4>
                  <p className="text-sm text-muted-foreground">
                    25% off all fares with valid student ID. Monthly student passes available for ₹300.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Senior Citizens</h4>
                  <p className="text-sm text-muted-foreground">
                    30% discount for passengers 60+ years with valid ID proof.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-medium">Weekend Family Special</h4>
                  <p className="text-sm text-muted-foreground">
                    Buy 3 tickets, get 1 free on weekends for family groups.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                Peak vs Off-Peak Pricing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-red-50 dark:bg-red-950/20 rounded-lg p-4">
                  <h4 className="font-medium text-red-700 dark:text-red-300 mb-2">Peak Hours</h4>
                  <div className="text-sm space-y-1">
                    <div>Morning: 7:00 AM - 9:00 AM</div>
                    <div>Evening: 6:00 PM - 8:00 PM</div>
                    <div className="text-red-600 dark:text-red-400 font-medium">+₹5 surcharge</div>
                  </div>
                </div>
                <div className="bg-green-50 dark:bg-green-950/20 rounded-lg p-4">
                  <h4 className="font-medium text-green-700 dark:text-green-300 mb-2">Off-Peak Hours</h4>
                  <div className="text-sm space-y-1">
                    <div>Rest of the day</div>
                    <div>Weekends & Holidays</div>
                    <div className="text-green-600 dark:text-green-400 font-medium">Regular rates</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}