import type { ParkingSpot, UserProfile } from '../types';

export const defaultUser: UserProfile = {
  name: 'Ankit',
  points: 120,
  reliability: 92,
};

export const initialSpots: ParkingSpot[] = [
  {
    id: 'P1',
    zone: 'Blue',
    level: 5,
    bay: 'B-512',
    driverName: 'Mia',
    leavingInMinutes: 8,
    status: 'available-soon',
    notes: 'Near lift access',
  },
  {
    id: 'P2',
    zone: 'Blue',
    level: 6,
    bay: 'B-604',
    driverName: 'Ethan',
    leavingInMinutes: 12,
    status: 'claimed',
    claimedBy: 'Sarah',
    notes: 'Top level corner',
  },
  {
    id: 'P3',
    zone: 'Red',
    level: 2,
    bay: 'R-214',
    driverName: 'Noah',
    leavingInMinutes: 4,
    status: 'available-soon',
    notes: 'Covered section',
  },
  {
    id: 'P4',
    zone: 'Blue',
    level: 4,
    bay: 'B-447',
    driverName: 'Olivia',
    leavingInMinutes: 20,
    status: 'occupied',
    notes: 'Staying longer',
  },
];
