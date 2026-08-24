import { useState } from 'react';

export function Asset({ src, alt, fallback }) {
  const [loaded, setLoaded] = useState(true);

  if (!src || !loaded) {
    return (
      <div className="asset-fallback" aria-label={`${fallback} image not provided`}>
        {fallback}
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setLoaded(false)} />;
}
