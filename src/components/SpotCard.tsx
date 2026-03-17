import { Clock3, MapPin, UserCircle2 } from 'lucide-react';
import type { ParkingSpot } from '../types';

type SpotCardProps = {
  spot: ParkingSpot;
  currentUserName: string;
  onClaim: (spotId: string) => void;
  onRelease: (spotId: string) => void;
};

export function SpotCard({ spot, currentUserName, onClaim, onRelease }: SpotCardProps) {
  const isClaimedByCurrentUser = spot.claimedBy === currentUserName;

  return (
    <article className="spot-card">
      <div className="spot-card-top">
        <div>
          <span className={`zone-tag ${spot.zone.toLowerCase()}`}>{spot.zone}</span>
          <h3>
            Level {spot.level} · {spot.bay}
          </h3>
        </div>
        <span className={`status-pill ${spot.status}`}>{spot.status.replace('-', ' ')}</span>
      </div>

      <div className="spot-meta">
        <span>
          <UserCircle2 size={16} />
          {spot.driverName}
        </span>
        <span>
          <Clock3 size={16} />
          Leaving in {spot.leavingInMinutes} min
        </span>
        <span>
          <MapPin size={16} />
          {spot.notes ?? 'No extra notes'}
        </span>
      </div>

      {spot.claimedBy ? (
        <p className="claimed-copy">Claimed by {spot.claimedBy}</p>
      ) : (
        <p className="claimed-copy">No one has reserved this handover yet.</p>
      )}

      <div className="card-actions">
        {spot.status === 'available-soon' && !spot.claimedBy ? (
          <button className="secondary-button" onClick={() => onClaim(spot.id)}>
            Claim this spot
          </button>
        ) : null}

        {isClaimedByCurrentUser ? (
          <button className="ghost-button" onClick={() => onRelease(spot.id)}>
            Release claim
          </button>
        ) : null}
      </div>
    </article>
  );
}
