"use client";
import { useEffect, useState } from "react";

export function useFloatingById(sentryId: string, rootMargin: string = "0px") {
  const [show, setShow] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const sentry = document.getElementById(sentryId);
    if (!sentry) {
      console.warn(`Footer sentry element with id "${sentryId}" not found`);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      {
        root: null,
        rootMargin: "100px 0px 0px 0px", 
        threshold: 0,
      }
    );

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          setHasScrolled(scrollY > 150); 
          ticking = false;
        });
        ticking = true;
      }
    };

    observer.observe(sentry);
    window.addEventListener('scroll', handleScroll, { passive: true });
    
    handleScroll();

    return () => {
      observer.unobserve(sentry);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [sentryId]);

  useEffect(() => {
    setShow(hasScrolled && !isFooterVisible);
  }, [hasScrolled, isFooterVisible]);

  return show;
}