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
  const [tier, setTier] = useState(kind === 'banners' ? 'same-day' : 'standard');
  const [dest, setDest] = useState('office');
  const [material, setMaterial] = useState('vinyl');
  const [bulk, setBulk] = useState(false);

  useEffect(() => {
    setEventDate(defaultDate());
    setReady(true);
  }, []);

  const canopy = kind === 'canopies';
  const banners = kind === 'banners';
  const fabric = banners && material === 'fabric';
  const vinylFamily = banners && material === 'vinyl';

  const productionDays = (() => {
    if (vinylFamily) return (tier === 'same-day' ? 0 : 1) + (bulk ? 2 : 0);
    if (fabric || canopy) return tier === 'rush' ? 3 : 8;
    return tier === 'rush' ? 3 : 8;
  })();
  const warehouseBuffer = dest === 'warehouse' ? 5 : 0;
  const approvalBy = ready && eventDate ? addBusinessDays(eventDate, productionDays + warehouseBuffer) : '';

  const productionLabel = canopy
    ? (tier === 'rush' ? '2–3 business days rush production' : '6–8 business days standard production')
    : fabric
      ? (tier === 'rush' ? '2–3 day rush production' : '6–8 business days standard production')
      : vinylFamily
        ? (tier === 'same-day'
          ? 'same business day when artwork is approved before 12pm PST'
          : 'next business day when artwork is approved before 4pm PST')
        : 'See product page for exact production lead time';

  const planningNote = useMemo(() => {
    if (canopy) {
      return `Canopy tents and table covers: ${productionLabel}. Count backward from the in-hands date using that production window.`;
    }
    if (banners) {
      return '13oz vinyl, mesh and 18oz blockout: artwork approved before 12pm PST ships the same business day; before 4pm PST ships the next business day; over 100 pieces adds 2 business days. The 9oz fabric banner is 6–8 business days standard, with a 2–3 day rush. These are product-page production figures, not delivery times.';
    }
    return 'Displays, backdrops and banner stands list their own production lead times on each product page. Most of those pages show 6–8 business days standard and a 2–3 day rush. The dates below use that range as a planning estimate only — confirm the product page and /shipping before you order.';
  }, [canopy, banners, productionLabel]);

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
        {banners && (
          <fieldset>
            <legend>Banner material</legend>
            <label><input type="radio" name="banner-material" checked={material === 'vinyl'} onChange={() => { setMaterial('vinyl'); setTier('same-day'); }} /> 13oz vinyl / mesh / 18oz blockout</label>
            <label><input type="radio" name="banner-material" checked={material === 'fabric'} onChange={() => { setMaterial('fabric'); setTier('standard'); }} /> 9oz fabric banner</label>
            {vinylFamily && (
              <label><input type="checkbox" checked={bulk} onChange={(e) => setBulk(e.target.checked)} /> Order over 100 pieces (+2 business days)</label>
            )}
          </fieldset>
        )}
        <fieldset>
          <legend>Production tier</legend>
          {vinylFamily ? (
            <>
              <label><input type="radio" name="prod-tier" checked={tier === 'same-day'} onChange={() => setTier('same-day')} /> Approved before 12pm PST</label>
              <label><input type="radio" name="prod-tier" checked={tier === 'next-day'} onChange={() => setTier('next-day')} /> Approved before 4pm PST</label>
            </>
          ) : (
            <>
              <label><input type="radio" name="prod-tier" checked={tier === 'standard'} onChange={() => setTier('standard')} /> Standard Production</label>
              <label><input type="radio" name="prod-tier" checked={tier === 'rush'} onChange={() => setTier('rush')} /> Rush Production</label>
            </>
          )}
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
          {canopy || banners ? ` (${productionLabel}${bulk && vinylFamily ? '; over 100 pieces adds 2 business days' : ''})` : ' (planning estimate — see product page for exact production lead time)'}.
        </p>
      )}
      {!canopy && !banners && (
        <p>
          Planning estimate range for many displays is often similar to other made-to-order fabric goods, but Apex does not publish one display-wide lead time.
          Open the product page and <Link to="/shipping">/shipping</Link> for the verified window.
        </p>
      )}
      <p className="loc-disclaimer">{CALCULATOR_DISCLAIMER(city)}</p>
    </section>
  );
}
