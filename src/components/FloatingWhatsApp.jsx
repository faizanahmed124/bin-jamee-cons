import { company } from '../config/site.js';
import Icon from './Icon.jsx';

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(company.whatsappGreeting)}`;
  return (
    <a className="fab-wa" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <Icon name="whatsapp" size={28} />
    </a>
  );
}
