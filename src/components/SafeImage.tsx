import { useState } from 'react';
import { Code2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SafeImage({ src, alt, fallbackTitle, className = '' }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#111827] via-[#0F172A] to-[#0B0F19] p-6 text-center ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700/80 bg-[#0B0F19] text-[#38BDF8]">
          <Code2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-slate-300">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
