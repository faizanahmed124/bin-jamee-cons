import { company, nav, social } from '../config/site.js';
import Icon from './Icon.jsx';
import Logo from './Logo.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-about">
            Professional construction solutions built around quality, trust, and excellence, based in {company.location}.
          </p>
        </div>
        <div>
          <h4>Navigate</h4>
          <ul>
            {nav.map((n) => <li key={n.href}><a href={n.href}>{n.label}</a></li>)}
          </ul>
        </div>
        <div>
          <h4>Contact</h4>
          <ul>
            <li>{company.location}</li>
            <li><a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a></li>
            <li><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
          <div className="social">
            {social.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer">
                <Icon name={s.icon} size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
