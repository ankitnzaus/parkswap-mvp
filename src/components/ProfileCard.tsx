import { Award, ShieldCheck, Star } from 'lucide-react';
import type { UserProfile } from '../types';

type ProfileCardProps = {
  user: UserProfile;
};

export function ProfileCard({ user }: ProfileCardProps) {
  return (
    <section className="panel">
      <div className="panel-title-row">
        <h2>Your driver profile</h2>
      </div>
      <div className="profile-card">
        <div>
          <p className="profile-name">{user.name}</p>
          <p className="profile-subtext">Monash student driver</p>
        </div>
        <div className="profile-metrics">
          <div>
            <Star size={16} />
            <span>{user.points} pts</span>
          </div>
          <div>
            <ShieldCheck size={16} />
            <span>{user.reliability}% reliable</span>
          </div>
          <div>
            <Award size={16} />
            <span>Priority queue eligible</span>
          </div>
        </div>
      </div>
    </section>
  );
}
