import { Route } from '../types/transport';

export const busRoutes: Route[] = [
  {
    routeNumber: "BT-01",
    routeName: "Bathinda - Patiala Express",
    destination: "Patiala Main Bus Stand",
    nextArrival: "5 min",
    status: "ontime" as const,
    occupancy: "medium" as const,
    color: "#2563eb",
    baseFare: 12,
    maxFare: 55,
    transportType: "bus",
    frequency: "Every 15 min",
    capacity: 50
  },
  {
    routeNumber: "ZR-15",
    routeName: "Zirakpur - Chandigarh",
    destination: "Elante Mall",
    nextArrival: "3 min",
    delay: 2,
    status: "delayed" as const,
    occupancy: "high" as const,
    color: "#2563eb",
    baseFare: 8,
    maxFare: 22,
    transportType: "bus",
    frequency: "Every 10 min",
    capacity: 45
  },
  {
    routeNumber: "FD-07",
    routeName: "Faridkot Local",
    destination: "Golewala Bus Stop",
    nextArrival: "8 min",
    status: "ontime" as const, 
    occupancy: "low" as const,
    color: "#2563eb",
    baseFare: 6,
    maxFare: 18,
    transportType: "bus",
    frequency: "Every 20 min",
    capacity: 40
  },
  {
    routeNumber: "PT-03",
    routeName: "Patiala City Circular",
    destination: "Mall Road to Bus Stand",
    nextArrival: "7 min",
    status: "ontime" as const,
    occupancy: "medium" as const,
    color: "#2563eb",
    baseFare: 5,
    maxFare: 15,
    transportType: "bus",
    frequency: "Every 12 min",
    capacity: 42
  },
  {
    routeNumber: "BT-12",
    routeName: "Bathinda Local Loop",
    destination: "Mall Road to Railway Station",
    nextArrival: "4 min",
    status: "ontime" as const,
    occupancy: "low" as const,
    color: "#2563eb",
    baseFare: 4,
    maxFare: 12,
    transportType: "bus",
    frequency: "Every 18 min",
    capacity: 38
  },
  {
    routeNumber: "ZR-22",
    routeName: "Zirakpur - Mohali Express",
    destination: "Phase 11 to IT City",
    nextArrival: "6 min",
    status: "ontime" as const,
    occupancy: "high" as const,
    color: "#2563eb",
    baseFare: 10,
    maxFare: 28,
    transportType: "bus",
    frequency: "Every 8 min",
    capacity: 48
  }
];

