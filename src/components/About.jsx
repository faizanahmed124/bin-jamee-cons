import { images } from '../config/site.js';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

const points = [
  ['Quality', 'Careful workmanship and attention to detail on every build.'],
  ['Reliability', 'A dependable team you can count on from planning to handover.'],
  ['Commitment', 'Dedicated to understanding your goals and delivering on them.'],
];

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal className="about-media">
          <Photo id={images.about} alt="Construction team working on a reinforced concrete structure" width={900} ratio="4 / 5" />
          <div className="about-badge">
            <span>Lahore</span>
            <small>Pakistan</small>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <p className="eyebrow eyebrow-dark">About Us</p>
          <h2>Construction you can trust, built with care.</h2>
          <p className="lead">
            Bin Jameel Construction is a Lahore-based construction company focused on turning your plans into
            well-built, lasting spaces. We approach every project with a simple belief: good building starts with
            honest communication and careful work.
          </p>
          <p>
            Whether you are building a home, developing commercial premises, or upgrading an existing property, we
            aim to make the process clear, organised, and dependable.
          </p>
          <ul className="about-points">
            {points.map(([title, text]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
