"use client";
import { useEffect, useRef, ReactNode } from "react";
export default function R({
  children,
  d = 0,
  className = "",
}: {
  children: ReactNode;
  d?: number;
  className?: string;
}) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const e = r.current!;
    const o = new IntersectionObserver(
      ([x]) => {
        if (x.isIntersecting) {
          e.classList.add("in");
          o.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    o.observe(e);
    return () => o.disconnect();
  }, []);
  return (
    <div
      ref={r}
      className={"rv " + className}
      style={{ transitionDelay: d + "ms" }}
    >
      {children}
    </div>
  );
}
