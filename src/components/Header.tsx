import { CarFront, MapPinned } from 'lucide-react';

type HeaderProps = {
  totalSoon: number;
  claimedCount: number;
};

export function Header({ totalSoon, claimedCount }: HeaderProps) {
  return (
    <header className="hero">
      <div>
        <div className="brand-row">
          <div className="brand-badge">
            <CarFront size={20} />
          </div>
          <span className="brand-name">ParkSwap</span>
        </div>
        <h1>Student-to-student parking handover for Monash.</h1>
        <p>
          A simple MVP that lets drivers mark when they are leaving, and lets other
          students claim that spot before entering the chaos of a multi-level car park.
        </p>
      </div>

      <div className="hero-card">
        <div className="stat-card">
          <span className="stat-label">Leaving soon</span>
          <strong>{totalSoon}</strong>
        </div>
        <div className="stat-card">
          <span className="stat-label">Already claimed</span>
          <strong>{claimedCount}</strong>
        </div>
        <div className="location-pill">
          <MapPinned size={16} />
          Monash University Clayton · North West Parking
        </div>
      </div>
    </header>
  );
}
