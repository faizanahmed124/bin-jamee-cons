import { useEffect, useRef } from 'react';
import { images, photo } from '../config/site.js';
import Icon from './Icon.jsx';

export default function Hero() {
  const wrap = useRef(null);

  // Gentle parallax: the background drifts slower than the page.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (wrap.current && window.scrollY < window.innerHeight * 1.2) {
          wrap.current.style.setProperty('--py', `${window.scrollY * 0.25}px`);
        }
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="top" className="hero" style={{ '--hero-img': `url(${photo(images.hero, 1800)})` }}>
      <div className="hero-bg-wrap" ref={wrap}><div className="hero-bg" /></div>
      <div className="hero-overlay" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-content">
        <p className="eyebrow hero-in" style={{ animationDelay: '100ms' }}>Bin Jameel Construction · Lahore</p>
        <h1 className="hero-in" style={{ animationDelay: '220ms' }}>
          Building Your Vision, <span>Creating Your Future.</span>
        </h1>
        <p className="hero-sub hero-in" style={{ animationDelay: '340ms' }}>
          Professional construction solutions built around quality, trust, and excellence.
        </p>
        <div className="hero-actions hero-in" style={{ animationDelay: '460ms' }}>
          <a href="#projects" className="btn btn-gold">
            Explore Our Work <Icon name="arrow" size={18} />
          </a>
          <a href="#contact" className="btn btn-outline">Contact Us</a>
        </div>
      </div>
      <a href="#about" className="scroll-cue" aria-label="Scroll to About section"><span /></a>
    </section>
  );
}
