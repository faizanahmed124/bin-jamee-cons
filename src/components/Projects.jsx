import { projects } from '../config/site.js';
import Photo from './Photo.jsx';
import Reveal from './Reveal.jsx';

export default function Projects() {
  return (
    <section id="projects" className="section section-dark">
      <div className="container">
        <Reveal className="section-head">
          <p className="eyebrow">Featured Projects</p>
          <h2>A look at what we aim to deliver</h2>
          <p className="demo-note">Sample projects are demo placeholders, not completed company work.</p>
        </Reveal>
        <div className="grid grid-2">
          {projects.map((p, i) => (
            <Reveal as="article" key={p.title} delay={(i % 2) * 100} className="project">
              <Photo id={p.image} alt={`Demo placeholder image for ${p.title}`} width={1000} ratio="4 / 3" />
              <div className="project-caption">
                <span className="tag">Demo placeholder</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
