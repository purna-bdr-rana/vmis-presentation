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
