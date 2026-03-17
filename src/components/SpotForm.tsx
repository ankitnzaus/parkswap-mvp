import { useState } from 'react';

type SpotFormProps = {
  onSubmit: (form: {
    driverName: string;
    zone: 'Blue' | 'Red' | 'Green';
    level: number;
    bay: string;
    leavingInMinutes: number;
    notes: string;
  }) => void;
};

export function SpotForm({ onSubmit }: SpotFormProps) {
  const [driverName, setDriverName] = useState('Ankit');
  const [zone, setZone] = useState<'Blue' | 'Red' | 'Green'>('Blue');
  const [level, setLevel] = useState(5);
  const [bay, setBay] = useState('B-501');
  const [leavingInMinutes, setLeavingInMinutes] = useState(10);
  const [notes, setNotes] = useState('Near stairwell');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({
      driverName,
      zone,
      level,
      bay,
      leavingInMinutes,
      notes,
    });
  };

  return (
    <section className="panel">
      <div className="panel-title-row">
        <h2>List your spot</h2>
        <span className="panel-caption">Fastest way to make the concept tangible</span>
      </div>
      <form className="spot-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Name
            <input value={driverName} onChange={(e) => setDriverName(e.target.value)} required />
          </label>

          <label>
            Zone
            <select value={zone} onChange={(e) => setZone(e.target.value as 'Blue' | 'Red' | 'Green')}>
              <option>Blue</option>
              <option>Red</option>
              <option>Green</option>
            </select>
          </label>

          <label>
            Level
            <input
              type="number"
              min="1"
              max="6"
              value={level}
              onChange={(e) => setLevel(Number(e.target.value))}
              required
            />
          </label>

          <label>
            Bay
            <input value={bay} onChange={(e) => setBay(e.target.value)} required />
          </label>

          <label>
            Leaving in (mins)
            <input
              type="number"
              min="1"
              max="60"
              value={leavingInMinutes}
              onChange={(e) => setLeavingInMinutes(Number(e.target.value))}
              required
            />
          </label>

          <label>
            Notes
            <input value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>

        <button className="primary-button" type="submit">
          Publish spot handover
        </button>
      </form>
    </section>
  );
}
