import React, { useState, useEffect } from 'react';
import { getMediaLocal } from '@/src/lib/localDb';

interface LocalImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src?: string;
  alt?: string;
  fallback?: React.ReactNode;
  className?: string;
}

export function LocalImage({ src, fallback, ...props }: LocalImageProps) {
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;
    let createdBlobUrl: string | null = null;

    if (!src) {
      setObjectUrl(null);
      setError(false);
      return;
    }

    if (src.startsWith('local://')) {
      setObjectUrl(null);
      setError(false);
      const loadLocal = async () => {
        try {
          const id = src.replace('local://', '');
          const blob = await getMediaLocal(id);
          if (!active) return;
          if (blob) {
            createdBlobUrl = URL.createObjectURL(blob);
            setObjectUrl(createdBlobUrl);
            setError(false);
          } else {
            setError(true);
          }
        } catch (err) {
          console.error("LocalImage resolution failed:", err);
          if (active) setError(true);
        }
      };
      loadLocal();
    } else {
      setObjectUrl(src);
      setError(false);
    }

    return () => {
      active = false;
      if (createdBlobUrl) {
        URL.revokeObjectURL(createdBlobUrl);
      }
    };
  }, [src]);

  if ((!src || error) && fallback) {
    return <>{fallback}</>;
  }

  return (
    <img 
      src={objectUrl || undefined} 
      {...props} 
      onError={() => {
        if (objectUrl && objectUrl.includes('/maxresdefault.jpg')) {
          setObjectUrl(objectUrl.replace('/maxresdefault.jpg', '/hqdefault.jpg'));
          return;
        }
        setError(true);
      }}
    />
  );
}
