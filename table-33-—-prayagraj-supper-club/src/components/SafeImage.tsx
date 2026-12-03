import React, { useState } from 'react';
import { UtensilsCrossed } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#F6E394] via-[#FDF7DC] to-[#EED479] text-[#261911] ${className}`}
      >
        <div className="w-10 h-10 rounded-full bg-[#C8431F]/12 flex items-center justify-center mb-2">
          <UtensilsCrossed className="w-5 h-5 text-[#C8431F]" />
        </div>
        <p className="font-mono-tabular text-[10px] tracking-widest text-[#C8431F] uppercase">
          TABLE 33 · PRAYAGRAJ
        </p>
        <p className="font-display text-sm font-semibold mt-1 line-clamp-2">
          {fallbackTitle || alt}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
