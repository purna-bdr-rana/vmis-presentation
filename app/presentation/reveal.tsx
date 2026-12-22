"use client";

import { createContext, type ReactNode, useContext, useLayoutEffect, useRef } from "react";

export const RevealContext = createContext(0);
const format = new Intl.NumberFormat("en-US");

export function AnimatedCount({ from, to, suffix = "" }: {
  from: number;
  to: number;
  suffix?: string;
}) {
  const step = useContext(RevealContext);
  const number = useRef<HTMLSpanElement>(null);
  const previous = useRef(step);

  const finalText = format.format(to) + suffix;
  const display = step === 0 ? format.format(from) : finalText;

  useLayoutEffect(() => {
    const element = number.current;
    const animate = previous.current === 0 && step === 1;
    previous.current = step;
    if (!element) return;
    if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      element.textContent = display;
      return;
    }

    const start = performance.now();
    let frame: number;
    const count = (now: number) => {
      const progress = Math.min(1, Math.max(0, (now - start) / 1200));
      const value = Math.floor(from + (to - from) * (1 - (1 - progress) ** 3));
      element.textContent = progress === 1 ? finalText : format.format(value);
      if (progress < 1) frame = requestAnimationFrame(count);
    };
    count(start);
    return () => cancelAnimationFrame(frame);
  }, [step, display, finalText, from, to]);

  return (
    <strong>
      <span aria-hidden="true" ref={number}>{display}</span>
      <span className="sr-only">{display}</span>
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
