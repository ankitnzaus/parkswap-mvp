import { Layers3 } from 'lucide-react';

type ParkingBoardProps = {
  spotsByLevel: Record<number, number>;
};

export function ParkingBoard({ spotsByLevel }: ParkingBoardProps) {
  return (
    <section className="panel">
      <div className="panel-title-row">
        <h2>Live handover board</h2>
        <span className="panel-caption">MVP substitute for the real availability sign</span>
      </div>
      <div className="board-grid">
        {Object.entries(spotsByLevel)
          .sort((a, b) => Number(a[0]) - Number(b[0]))
          .map(([level, count]) => (
            <div className="board-tile" key={level}>
              <Layers3 size={18} />
              <span>Level {level}</span>
              <strong>{count} handovers</strong>
            </div>
          ))}
      </div>
    </section>
  );
}
