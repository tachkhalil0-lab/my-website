import { useState } from 'react';
import { Shield } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  containerClassName?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle,
  className = '',
  containerClassName = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#102A43] to-[#1E3A5F] p-8 text-center text-white ${containerClassName}`}
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10">
          <Shield className="h-6 w-6 text-blue-300" aria-hidden="true" />
        </div>
        <p className="font-display text-sm font-semibold text-white">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    </div>
  );
}
