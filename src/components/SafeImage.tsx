import { useState } from 'react';
import { Wind } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
  width?: number;
  height?: number;
}

const DEFAULT_IMAGE_SIZES = '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 600px';

function getIntrinsicDimensions(src: string, width?: number, height?: number) {
  if (width && height) {
    return { width, height };
  }
  if (src.includes('hero_hvac_air_')) {
    return { width: 1376, height: 768 };
  }
  if (src.startsWith('/src/assets/images/')) {
    return { width: 1200, height: 896 };
  }
  return { width, height };
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'PURE | AIR DUCT CLEANING USA',
  priority = false,
  sizes = DEFAULT_IMAGE_SIZES,
  width,
  height,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-blue-50 to-slate-200 text-slate-600 p-6 text-center ${className}`}
      >
        <Wind className="w-8 h-8 text-blue-700 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium tracking-tight text-slate-700">{fallbackTitle}</span>
      </div>
    );
  }

  const dimensions = getIntrinsicDimensions(src, width, height);
  const localJpgMatch = /^(\/src\/assets\/images\/[^/]+)\.jpg$/.exec(src);
  const loadingMode = priority ? 'eager' : 'lazy';
  const decodingMode = priority ? 'sync' : 'async';
  const fetchPriorityMode = priority ? 'high' : 'auto';

  if (localJpgMatch) {
    const basePath = localJpgMatch[1];
    const fullWidth = dimensions.width ?? 1200;
    const webpSrcSet = `${basePath}-480w.webp 480w, ${basePath}-800w.webp 800w, ${basePath}.webp ${fullWidth}w`;

    return (
      <picture className="contents">
        <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        <img
          src={src}
          alt={alt}
          width={dimensions.width}
          height={dimensions.height}
          loading={loadingMode}
          decoding={decodingMode}
          fetchPriority={fetchPriorityMode}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={dimensions.width}
      height={dimensions.height}
      loading={loadingMode}
      decoding={decodingMode}
      fetchPriority={fetchPriorityMode}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
