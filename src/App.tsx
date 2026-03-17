import { useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { ParkingBoard } from './components/ParkingBoard';
import { ProfileCard } from './components/ProfileCard';
import { SpotCard } from './components/SpotCard';
import { SpotForm } from './components/SpotForm';
import { defaultUser, initialSpots } from './data/mockData';
import type { ParkingSpot, UserProfile } from './types';

const SPOTS_KEY = 'parkswap_spots';
const USER_KEY = 'parkswap_user';

function loadSpots(): ParkingSpot[] {
  const raw = localStorage.getItem(SPOTS_KEY);
  return raw ? (JSON.parse(raw) as ParkingSpot[]) : initialSpots;
}

function loadUser(): UserProfile {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? (JSON.parse(raw) as UserProfile) : defaultUser;
}

export default function App() {
  const [spots, setSpots] = useState<ParkingSpot[]>([]);
  const [user, setUser] = useState<UserProfile>(defaultUser);
  const [filter, setFilter] = useState<'All' | 'Blue' | 'Red' | 'Green'>('All');

  useEffect(() => {
    setSpots(loadSpots());
    setUser(loadUser());
  }, []);

  useEffect(() => {
    if (spots.length > 0) {
      localStorage.setItem(SPOTS_KEY, JSON.stringify(spots));
    }
  }, [spots]);

  useEffect(() => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }, [user]);

  const visibleSpots = useMemo(() => {
    return spots.filter((spot) => (filter === 'All' ? true : spot.zone === filter));
  }, [filter, spots]);

  const spotsByLevel = useMemo(() => {
    return spots.reduce<Record<number, number>>((accumulator, spot) => {
      if (spot.status === 'available-soon') {
        accumulator[spot.level] = (accumulator[spot.level] ?? 0) + 1;
      }
      return accumulator;
    }, {});
  }, [spots]);

  const totalSoon = spots.filter((spot) => spot.status === 'available-soon').length;
  const claimedCount = spots.filter((spot) => Boolean(spot.claimedBy)).length;

  const handleAddSpot = (form: {
    driverName: string;
    zone: 'Blue' | 'Red' | 'Green';
    level: number;
    bay: string;
    leavingInMinutes: number;
    notes: string;
  }) => {
    const newSpot: ParkingSpot = {
      id: crypto.randomUUID(),
      zone: form.zone,
      level: form.level,
      bay: form.bay,
      driverName: form.driverName,
      leavingInMinutes: form.leavingInMinutes,
      notes: form.notes,
      status: 'available-soon',
    };

    setSpots((current) => [newSpot, ...current]);
    setUser((current) => ({ ...current, points: current.points + 10 }));
  };

  const handleClaim = (spotId: string) => {
    setSpots((current) =>
      current.map((spot) =>
        spot.id === spotId
          ? {
              ...spot,
              claimedBy: user.name,
              status: 'claimed',
            }
          : spot,
      ),
    );
  };

  const handleRelease = (spotId: string) => {
    setSpots((current) =>
      current.map((spot) =>
        spot.id === spotId
          ? {
              ...spot,
              claimedBy: undefined,
              status: 'available-soon',
            }
          : spot,
      ),
    );
  };

  return (
    <div className="app-shell">
      <Header totalSoon={totalSoon} claimedCount={claimedCount} />

      <main className="content-grid">
        <div className="left-column">
          <ProfileCard user={user} />
          <SpotForm onSubmit={handleAddSpot} />
          <ParkingBoard spotsByLevel={spotsByLevel} />
        </div>

        <section className="panel right-column">
          <div className="panel-title-row filter-row">
            <div>
              <h2>Open handovers</h2>
              <span className="panel-caption">A simple list recruiters can demo instantly</span>
            </div>

            <select value={filter} onChange={(e) => setFilter(e.target.value as 'All' | 'Blue' | 'Red' | 'Green')}>
              <option>All</option>
              <option>Blue</option>
              <option>Red</option>
              <option>Green</option>
            </select>
          </div>

          <div className="spot-list">
            {visibleSpots.map((spot) => (
              <SpotCard
                key={spot.id}
                spot={spot}
                currentUserName={user.name}
                onClaim={handleClaim}
                onRelease={handleRelease}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
