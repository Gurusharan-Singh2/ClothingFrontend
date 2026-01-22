'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { ImageOff } from 'lucide-react';

export function ImageWithFallback({ 
  src, 
  alt, 
  fallbackSrc = null, 
  className, 
  ...props 
}) {
  const [error, setError] = useState(false);
  
  useEffect(() => {
    setError(false);
  }, [src]);

  if (error || !src) {
    return (
      <div className={cn(
        "flex items-center justify-center bg-neutral-100 text-neutral-400",
        className
      )}>
        <ImageOff className="h-8 w-8 opacity-50" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      onError={() => setError(true)}
      className={className}
      {...props}
    />
  );
}
