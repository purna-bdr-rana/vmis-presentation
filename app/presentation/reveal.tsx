"use client";

import { createContext, type ReactNode, useContext, useEffect, useRef } from "react";

export const RevealContext = createContext(0);

export function VolunteerCount() {
  const step = useContext(RevealContext);
  const number = useRef<HTMLSpanElement>(null);
  const previous = useRef(step);

  useEffect(() => {
    const element = number.current;
    const animate = previous.current === 0 && step === 1;
    previous.current = step;
    if (!element) return;
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = "5,000+";
      return;
    }

    const format = new Intl.NumberFormat("en-US");
    const start = performance.now();
    let frame: number;
    const count = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1200));
      const value = Math.floor(30 + (5000 - 30) * (1 - (1 - progress) ** 3));
      element.textContent = progress === 1 ? "5,000+" : format.format(value);
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    count(start);
    return () => cancelAnimationFrame(frame);
  }, [step]);

  return (
    <strong>
      <span aria-hidden="true" ref={number}>5,000+</span>
      <span className="sr-only">More than 5,000</span>
    </strong>
  );
}

export function Reveal({
  at,
  as: Element = "div",
  className,
  children,
}: {
  at: number;
  as?: "div" | "li" | "p" | "span";
  className?: string;
  children: ReactNode;
}) {
  const step = useContext(RevealContext);
  const visible = step >= at;
  return (
    <Element
      className={className}
      data-reveal={visible ? "visible" : "waiting"}
      aria-hidden={visible ? undefined : true}
      inert={!visible}
    >
      {children}
    </Element>
  );
}
