export type TransportType = 'bus';

export interface TransportMode {
  id: TransportType;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Route {
  routeNumber: string;
  routeName: string;
  destination: string;
  nextArrival: string;
  delay?: number;
  status: 'ontime' | 'delayed' | 'cancelled';
  occupancy: 'low' | 'medium' | 'high';
  color: string;
  baseFare: number;
  maxFare: number;
  transportType: TransportType;
  frequency?: string;
  capacity?: number;
}

export interface Stop {
  id: string;
  name: string;
  arrivalTime: string;
  isPassed?: boolean;
  isCurrentLocation?: boolean;
  passengersAlighting?: number;
  currentOccupancy?: number;
  maxCapacity?: number;
  fareFromStart: number;
  distanceFromStart: number;
  transportTypes: TransportType[];
}

