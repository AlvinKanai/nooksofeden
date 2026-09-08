
'use client'

import React, { useRef, useEffect, useState } from 'react';

interface LazyVideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  poster?: string;
}

const LazyVideo: React.FC<LazyVideoProps> = ({ src, poster, ...props }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const videoElement = videoRef.current;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !isLoaded) {
            if (videoElement) {
              videoElement.src = src;
              videoElement.load();
              videoElement.play().catch(() => {
                // Handle autoplay failure silently
              });
              setIsLoaded(true);
              observer.unobserve(videoElement);
            }
          }
        });
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (videoElement) {
      observer.observe(videoElement);
    }

    return () => {
      if (videoElement) {
        observer.unobserve(videoElement);
      }
    };
  }, [src, isLoaded]);

  return (
    <video
      ref={videoRef}
      poster={poster}
      preload="metadata"
      {...props}
    />
  );
};

export default LazyVideo;
