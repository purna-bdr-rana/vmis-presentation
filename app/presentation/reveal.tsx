"use client";

import { createContext, type ReactNode, useContext } from "react";

export const RevealContext = createContext(0);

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
  const visible = useContext(RevealContext) >= at;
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

export function PhotoSequence({ children }: { children: ReactNode[] }) {
  const active = useContext(RevealContext);

  return (
    <div className="photo-sequence">
      {children.map((photo, index) => {
        const distance = active - index;
        return (
          <div
            key={index}
            className="sequence-print"
            data-position={distance < 0 ? "waiting" : distance === 0 ? "front" : distance === 1 ? "behind" : "back"}
            aria-hidden={distance !== 0}
          >
            {photo}
          </div>
        );
      })}
    </div>
  );
}
