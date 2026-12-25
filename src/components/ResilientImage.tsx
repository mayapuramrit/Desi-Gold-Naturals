import { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel = 'Mayapur Amrit Ghee',
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F3F0E8] via-[#EBE5D6] to-[#E3DBC7] text-[#5C564F] p-6 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Package className="w-8 h-8 text-[#8C6213]" strokeWidth={1.5} aria-hidden="true" />
        <span className="font-display text-lg text-[#1C1917] text-center">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
