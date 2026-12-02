import React, { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface OptimizedImageProps {
  webpSrc: string;
  fallbackSrc: string;
  smWebpSrc?: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  aspectRatio?: string;
  priority?: boolean;
  sizes?: string;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  webpSrc,
  fallbackSrc,
  smWebpSrc,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'w-full h-full',
  aspectRatio,
  priority = false,
  sizes = '(max-width: 640px) 100vw, 50vw',
}) => {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#fbeed9] to-[#e9d5bb] dark:from-[#261f1c] dark:to-[#1a1513] text-[#78350f] dark:text-[#f3a953] p-4 text-center ${wrapperClassName}`}
        style={aspectRatio ? { aspectRatio } : undefined}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="w-6 h-6 mb-1.5 opacity-70" aria-hidden="true" />
        <span className="text-xs font-semibold line-clamp-2 opacity-80">{alt}</span>
      </div>
    );
  }

  const webpSrcSet = smWebpSrc ? `${smWebpSrc} 640w, ${webpSrc} 1280w` : webpSrc;

  return (
    <div
      className={`relative overflow-hidden bg-stone-200/70 dark:bg-stone-800/70 ${wrapperClassName}`}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <picture className="block w-full h-full">
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={fallbackSrc}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`${className} transition-opacity duration-300 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </picture>
    </div>
  );
};
