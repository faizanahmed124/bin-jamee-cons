import { useState } from 'react';
import { company } from '../config/site.js';
import Icon from './Icon.jsx';
import Reveal from './Reveal.jsx';

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT;
const waLink = (text) => `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(text)}`;

function validate({ name, phone, message }) {
  const errors = {};
  if (name.trim().length < 2) errors.name = 'Please enter your name.';
  const digits = phone.replace(/\D/g, '');
  if (!/^[+\d][\d\s\-()]*$/.test(phone.trim()) || digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone number (10 to 15 digits).';
  }
  if (message.trim().length < 10) errors.message = 'Please tell us a little about your project (at least 10 characters).';
  return errors;
}

export default function Contact() {
  const [values, setValues] = useState({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | whatsapp | error

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    if (!ENDPOINT) {
      // No backend configured: hand the enquiry over to WhatsApp instead.
      const text = `${company.whatsappGreeting}\n\nName: ${values.name}\nPhone: ${values.phone}\n\n${values.message}`;
      window.open(waLink(text), '_blank', 'noopener');
      setStatus('whatsapp');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('success');
      setValues({ name: '', phone: '', message: '' });
    } catch {
      setStatus('error');
    }
  };

  const field = (name, label, props = {}) => {
    const Tag = props.as || 'input';
    return (
      <div className={`field ${errors[name] ? 'has-error' : ''}`}>
        <label htmlFor={name}>{label}</label>
        <Tag
          id={name}
          name={name}
          value={values[name]}
          onChange={onChange}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `${name}-err` : undefined}
          {...props}
          as={undefined}
        />
        {errors[name] && <p className="field-error" id={`${name}-err`} role="alert">{errors[name]}</p>}
      </div>
    );
  };

  const done = status === 'success' || status === 'whatsapp';

  return (
    <section id="contact" className="section section-navy">
      <div className="container contact-grid">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Let's talk about your project.</h2>
          <p className="lead">
            Tell us what you have in mind. Send a message or chat with us directly on WhatsApp and we will get back to you.
          </p>
          <a className="btn btn-whatsapp" href={waLink(company.whatsappGreeting)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" size={22} /> Chat on WhatsApp
          </a>
          <ul className="contact-list">
            <li><Icon name="pin" size={20} /><span>{company.location}</span></li>
            <li><Icon name="phone" size={20} /><a href={`tel:${company.phoneHref}`}>{company.phoneDisplay}</a></li>
            <li><Icon name="mail" size={20} /><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
          <p className="demo-note demo-note-light">Email is a placeholder until verified. Phone and WhatsApp are editable in the site config.</p>
        </Reveal>

        <Reveal delay={120} className="form-card">
          {done ? (
            <div className="form-state" role="status">
              <span className="state-icon ok"><Icon name="check" size={30} /></span>
              <h3>{status === 'success' ? 'Message sent' : 'Almost there'}</h3>
              <p>
                {status === 'success'
                  ? 'Thank you. We have received your enquiry and will be in touch soon.'
                  : 'WhatsApp has opened with your message ready. Press send there to complete your enquiry.'}
              </p>
              <button type="button" className="btn btn-gold" onClick={() => { setStatus('idle'); setValues({ name: '', phone: '', message: '' }); }}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate>
              <h3>Send us a message</h3>
              {field('name', 'Name', { type: 'text', autoComplete: 'name', placeholder: 'Your full name' })}
              {field('phone', 'Phone Number', { type: 'tel', autoComplete: 'tel', placeholder: '+92 3XX XXXXXXX', inputMode: 'tel' })}
              {field('message', 'Message', { as: 'textarea', rows: 5, placeholder: 'Tell us about your project' })}
              {status === 'error' && (
                <p className="form-error" role="alert">
                  <Icon name="alert" size={18} /> Something went wrong sending your message. Please try again or use WhatsApp.
                </p>
              )}
              <button type="submit" className="btn btn-gold btn-block" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
