"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const KNOB = 44; // h-11 w-11
const INSET = 8; // left-2 / right-2
const THRESHOLD = 0.7; // fraction of the track that counts as "slid"

function scrollToInventory() {
  document.getElementById("inventario")?.scrollIntoView({ behavior: "smooth" });
}

/**
 * Hero "slide to explore" control: drag the knob to the end of the pill to scroll
 * down to the inventory. Tap / Enter / Space on the pill does the same.
 */
export default function HeroSlideButton() {
  const trackRef = useRef<HTMLButtonElement>(null);
  const [max, setMax] = useState(0);
  const x = useMotionValue(0);
  const dragged = useRef(false);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const measure = () => setMax(Math.max(0, el.clientWidth - KNOB - INSET * 2));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Label fades out as the knob travels; the filled trail grows behind the knob.
  const labelOpacity = useTransform(x, [0, Math.max(1, max * 0.6)], [1, 0]);
  const trailWidth = useTransform(x, (v) => v + KNOB);

  const complete = () => {
    animate(x, max, { type: "spring", duration: 0.25, bounce: 0 });
    scrollToInventory();
    // Reset once the page has moved away, so it's ready when the user comes back.
    window.setTimeout(() => x.set(0), 900);
  };

  return (
    <button
      ref={trackRef}
      type="button"
      aria-label="Deslizá para ver el inventario"
      onClick={() => {
        if (dragged.current) {
          dragged.current = false;
          return;
        }
        complete();
      }}
      className="relative flex h-[3.875rem] w-full touch-pan-y select-none items-center justify-center overflow-hidden rounded-full bg-white px-14 text-base font-semibold text-black shadow-[0_10px_30px_-6px_rgba(0,0,0,0.45)] lg:w-[22rem]"
    >
      <motion.span
        aria-hidden
        style={{ width: trailWidth }}
        className="absolute left-2 top-[9px] h-11 rounded-full bg-black/10"
      />
      <motion.span style={{ opacity: labelOpacity }} className="relative">
        Deslizá para explorar
      </motion.span>
      <motion.span
        aria-hidden
        drag="x"
        dragConstraints={{ left: 0, right: max }}
        dragElastic={0.05}
        dragMomentum={false}
        style={{ x }}
        onDragStart={() => {
          dragged.current = true;
        }}
        onDragEnd={() => {
          if (x.get() >= max * THRESHOLD) complete();
          else animate(x, 0, { type: "spring", duration: 0.35, bounce: 0.2 });
        }}
        className="absolute left-2 top-[9px] flex h-11 w-11 cursor-grab items-center justify-center rounded-full bg-black text-white active:cursor-grabbing"
      >
        <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
      </motion.span>
    </button>
  );
}
