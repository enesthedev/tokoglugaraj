"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/use-in-view";

type RevealProps = React.ComponentProps<"div"> & {
  /** stagger delay in ms */
  delay?: number;
  as?: "div" | "li" | "section";
};

/** Scroll-reveal wrapper. Adds .is-visible when the element enters the viewport. */
export function Reveal({ className, delay = 0, as = "div", style, children, ...props }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>();
  const Comp = as as React.ElementType;
  return (
    <Comp
      ref={ref}
      className={cn("reveal", inView && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms`, ...style }}
      {...props}
    >
      {children}
    </Comp>
  );
}
