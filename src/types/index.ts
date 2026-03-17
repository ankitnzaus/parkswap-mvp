export type SpotStatus = 'available-soon' | 'claimed' | 'occupied';

export type ParkingSpot = {
  id: string;
  zone: 'Blue' | 'Red' | 'Green';
  level: number;
  bay: string;
  driverName: string;
  leavingInMinutes: number;
  status: SpotStatus;
  claimedBy?: string;
  notes?: string;
};

export type UserProfile = {
  name: string;
  points: number;
  reliability: number;
};
