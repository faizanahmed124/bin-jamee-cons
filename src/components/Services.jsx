import { services } from '../config/site.js';
import Icon from './Icon.jsx';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

export default function Services() {
  return (
    <section id="services" className="section section-tint">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow-dark">Our Services</p>
          <h2>What we can build for you</h2>
          <p className="demo-note">Proposed services shown as demo content, to be confirmed by the company.</p>
        </Reveal>
        <div className="grid grid-4">
          {services.map((s, i) => (
            <Reveal as="article" key={s.title} delay={i * 90} className="card service-card">
              <div className="card-img">
                <Photo id={s.image} alt="" width={640} ratio="4 / 3" />
              </div>
              <div className="card-body">
                <span className="icon-chip"><Icon name={s.icon} size={22} /></span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
