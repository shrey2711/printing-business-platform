import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CALCULATOR_DISCLAIMER } from '../../data/batch1LocationPages';

const addBusinessDays = (iso, days) => {
  const d = new Date(`${iso}T12:00:00`);
  let left = days;
  while (left > 0) {
    d.setDate(d.getDate() - 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6) left -= 1;
  }
  return d.toISOString().slice(0, 10);
};

const defaultDate = () => {
  const d = new Date();
  d.setDate(d.getDate() + 30);
  return d.toISOString().slice(0, 10);
};

export default function ShowDateDeadlineCalculator({ city, kind }) {
  const [ready, setReady] = useState(false);
  const [eventDate, setEventDate] = useState('');
  const [tier, setTier] = useState('standard');
  const [dest, setDest] = useState('office');

  useEffect(() => {
    setEventDate(defaultDate());
    setReady(true);
  }, []);

  const canopy = kind === 'canopies';
  const productionDays = canopy ? (tier === 'rush' ? 3 : 8) : (tier === 'rush' ? 3 : 8);
  const warehouseBuffer = dest === 'warehouse' ? 5 : 0;
  const approvalBy = ready && eventDate ? addBusinessDays(eventDate, productionDays + warehouseBuffer) : '';

  const productionLabel = canopy
    ? (tier === 'rush' ? '2–3 business days rush production' : '6–8 business days standard production')
    : 'See product page for exact production lead time';

  const planningNote = useMemo(() => {
    if (canopy) {
      return `Canopy tents and table covers: ${productionLabel}. Count backward from the in-hands date using that production window.`;
    }
    return 'Displays, backdrops and banner stands list their own production lead times on each product page. The dates below use a planning estimate only — confirm the product page and /shipping before you order.';
  }, [canopy, productionLabel]);

  return (
    <section className="section-block loc-tool" id="deadline-calculator">
      <p className="loc-tool-title"><strong>Show-date and artwork-proof deadline planner</strong></p>
      <p>
        Choose an in-hands date to estimate a written artwork-proof approval deadline.
        {' '}<Link to="/shipping">Shipping &amp; Delivery Times</Link> explains production versus transit.
      </p>
      <div className="loc-tool-grid">
        <label>
          Your Event / In-Hands Date
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            suppressHydrationWarning
          />
        </label>
        <fieldset>
          <legend>Production tier</legend>
          <label><input type="radio" name="prod-tier" checked={tier === 'standard'} onChange={() => setTier('standard')} /> Standard Production</label>
          <label><input type="radio" name="prod-tier" checked={tier === 'rush'} onChange={() => setTier('rush')} /> Rush Production</label>
        </fieldset>
        <fieldset>
          <legend>Delivery destination</legend>
          <label><input type="radio" name="dest" checked={dest === 'office'} onChange={() => setDest('office')} /> Direct to Office / Hotel</label>
          <label><input type="radio" name="dest" checked={dest === 'warehouse'} onChange={() => setDest('warehouse')} /> Convention Advance Warehouse</label>
        </fieldset>
      </div>
      <p>{planningNote}</p>
      {dest === 'warehouse' && (
        <p>Advance-warehouse receiving often needs an extra planning buffer. This planner adds a configurable 5-business-day warehouse note on top of production; confirm the show manual for the actual cutoff.</p>
      )}
      {approvalBy && (
        <p className="loc-tool-result">
          Planning estimate: approve the written artwork proof by <strong>{approvalBy}</strong>
          {canopy ? ` (${productionLabel})` : ' (planning estimate — see product page for exact production lead time)'}.
        </p>
      )}
      {!canopy && (
        <p>
          Planning estimate range for many displays is often similar to other made-to-order fabric goods, but Apex does not publish one display-wide lead time.
          Open the product page and <Link to="/shipping">/shipping</Link> for the verified window.
        </p>
      )}
      <p className="loc-disclaimer">{CALCULATOR_DISCLAIMER(city)}</p>
    </section>
  );
}
