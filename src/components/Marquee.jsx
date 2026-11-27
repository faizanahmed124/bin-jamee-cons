const items = ['Residential Construction', 'Commercial Construction', 'Renovation & Remodeling', 'Architectural & Structural Work'];

// Decorative ticker; the duplicate set is hidden from assistive tech.
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((n) => (
          <div className="marquee-set" key={n}>
            {items.map((t) => (<span key={t + n}>{t}<i /></span>))}
            {items.map((t) => (<span key={t + n + 'b'}>{t}<i /></span>))}
          </div>
        ))}
      </div>
    </div>
  );
}
