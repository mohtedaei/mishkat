'use client';

import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import { sanitizeAssetUrl } from '@/lib/url-safety';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  fallbackSrc?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
  fallbackSrc,
}) => {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'icon'>('primary');

  if (stage === 'icon') {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-emerald-950 via-emerald-900 to-stone-900 p-2 text-center text-stone-100 ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full border border-amber-300/30 bg-amber-400/10 text-amber-200">
          <BookOpen className="h-4 w-4" />
        </div>
        {fallbackTitle && !fallbackSrc && (
          <p className="mt-2 font-display text-sm font-bold text-stone-100 line-clamp-1">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  const safeSrc = sanitizeAssetUrl(src, '/images/courtyard-arch.jpg');
  const safeFallback = fallbackSrc
    ? sanitizeAssetUrl(fallbackSrc, '/images/courtyard-arch.jpg')
    : undefined;
  const activeSrc = stage === 'fallback' && safeFallback ? safeFallback : safeSrc;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={activeSrc}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary' && fallbackSrc && fallbackSrc !== src) {
          setStage('fallback');
        } else {
          setStage('icon');
        }
      }}
      className={className}
    />
  );
};
