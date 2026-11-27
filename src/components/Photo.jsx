import { useState } from 'react';
import { photo } from '../config/site.js';

// Responsive image with lazy loading and a navy placeholder if the image fails.
export default function Photo({ id, alt, width = 900, ratio = '3 / 2', eager = false, className = '' }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return <div className={`photo-fallback ${className}`} style={{ aspectRatio: ratio }} role="img" aria-label={alt} />;
  }
  return (
    <img
      className={className}
      src={photo(id, width)}
      srcSet={`${photo(id, Math.round(width / 2))} ${Math.round(width / 2)}w, ${photo(id, width)} ${width}w, ${photo(id, width * 2)} ${width * 2}w`}
      sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 600px"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      style={{ aspectRatio: ratio }}
      onError={() => setFailed(true)}
    />
  );
}
