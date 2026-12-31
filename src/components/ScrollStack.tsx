"use client";

import { type ReactNode, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";

export interface ScrollStackItemProps {
  itemClassName?: string;
  children: ReactNode;
}

export function ScrollStackItem({
  children,
  itemClassName = "",
}: ScrollStackItemProps) {
  return (
    <article
      className={`scroll-stack-card relative w-full origin-top ${itemClassName}`}
    >
      {children}
    </article>
  );
}

interface ScrollStackProps {
  children: ReactNode;
  className?: string;
  itemDistance?: number;
  itemScale?: number;
  itemStackDistance?: number;
  stackPosition?: number;
  useWindowScroll?: boolean;
}

// React Bits ScrollStack, with pin positions measured in untransformed layout coordinates.
export default function ScrollStack({
  children,
  className = "",
  itemDistance = 32,
  itemScale = 0.04,
  itemStackDistance = 18,
  stackPosition = 112,
  useWindowScroll = false,
}: ScrollStackProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const scroller = scrollerRef.current;
    const inner = innerRef.current;
    if (!scroller || !inner) return;

    const cards = Array.from(
      inner.querySelectorAll<HTMLElement>(".scroll-stack-card"),
    );
    if (cards.length < 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const wrapper = useWindowScroll ? window : scroller;
    let lenis: Lenis | undefined;
    let starts: number[] = [];

    function updateCardTransforms() {
      if (!starts.length) return;
      const scroll = useWindowScroll ? window.scrollY : scroller!.scrollTop;
      const last = starts.length - 1;
      const position = Math.min(scroll, starts[last]);
      // Each incoming card adds one layer of depth to the cards behind it.
      let depth = 0;
      for (let i = 0; i < last; i++) {
        const t = Math.max(
          0,
          Math.min(1, (position - starts[i]) / (starts[i + 1] - starts[i])),
        );
        depth += t * t * (3 - 2 * t);
      }
      cards.forEach((card, i) => {
        const y = Math.max(0, position - starts[i]);
        const scale = 1 - itemScale * Math.max(0, depth - i);
        const transform = y ? `translate3d(0, ${y}px, 0) scale(${scale})` : "";
        if (card.style.transform !== transform)
          card.style.transform = transform;
      });
    }

    const measure = () => {
      const height = useWindowScroll
        ? window.innerHeight
        : scroller.clientHeight;
      const top = useWindowScroll
        ? inner.getBoundingClientRect().top + window.scrollY
        : 0;
      const fits = cards.every(
        (card, i) =>
          card.offsetHeight + stackPosition + i * itemStackDistance + 16 <=
          height,
      );
      if (reduced.matches || !fits) {
        starts = [];
        cards.forEach((card) => card.style.removeProperty("transform"));
        return;
      }
      starts = cards.map(
        (card, i) =>
          top + card.offsetTop - stackPosition - i * itemStackDistance,
      );
      updateCardTransforms();
    };

    const setupLenis = () => {
      lenis?.destroy();
      if (!reduced.matches) {
        lenis = new Lenis({
          wrapper,
          content: useWindowScroll ? document.documentElement : inner,
          autoRaf: true,
          anchors: { offset: -80 },
          lerp: 0.13,
          syncTouch: false,
        });
      }
      measure();
    };

    setupLenis();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    observer.observe(scroller);
    cards.forEach((card) => observer.observe(card));
    reduced.addEventListener("change", setupLenis);
    wrapper.addEventListener("scroll", updateCardTransforms, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", setupLenis);
      wrapper.removeEventListener("scroll", updateCardTransforms);
      window.removeEventListener("resize", measure);
      lenis?.destroy();
    };
  }, [children, itemScale, itemStackDistance, stackPosition, useWindowScroll]);

  return (
    <div
      ref={scrollerRef}
      className={`${useWindowScroll ? "" : "h-full overflow-y-auto"} ${className}`}
    >
      <div
        ref={innerRef}
        className="scroll-stack-inner relative grid"
        style={{ gap: itemDistance }}
      >
        {children}
      </div>
    </div>
  );
}
