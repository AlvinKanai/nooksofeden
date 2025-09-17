// hooks/useFooterFloating.ts
import { useEffect, useState } from "react";

export function useFloatingById(targetId: string, rootMargin = "0px 0px -95% 0px") {
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = document.getElementById(targetId);
    if (!el) return; // this element always exists now
    const io = new IntersectionObserver(
      ([e]) => setActive(e.isIntersecting),
      { root: null, rootMargin, threshold: 0 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [targetId, rootMargin]);

  return active;
}
