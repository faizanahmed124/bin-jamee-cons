import { highlights } from '../config/site.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';

export default function WhyUs() {
  return (
    <section id="why-us" className="section">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow-dark">Why Choose Us</p>
          <h2>Built on the things that matter</h2>
        </Reveal>
        <div className="grid grid-4">
          {highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 90} className="why-card">
              <span className="why-num" aria-hidden="true">0{i + 1}</span>
              <span className="icon-chip icon-chip-navy"><Icon name={h.icon} size={24} /></span>
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
