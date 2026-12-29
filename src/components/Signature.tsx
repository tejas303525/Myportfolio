"use client";
import {useEffect, useRef, type CSSProperties} from "react";
import data from "@/data/signature.json";

/** The handwritten name. `write` plays the drawing animation. */
export default function Signature({
  write = false,
  className
}: {
  write?: boolean;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);

  // The running light stops while the signature is off screen.
  useEffect(() => {
    const el = ref.current;
    if (!write || !el) return;
    const io = new IntersectionObserver(([e]) =>
      el.toggleAttribute("data-paused", !e.isIntersecting)
    );
    io.observe(el);
    return () => io.disconnect();
  }, [write]);

  let t = 0.15;
  return (
    <svg
      ref={ref}
      viewBox={data.viewBox.join(" ")}
      role="img"
      aria-label="Tejas Kumar"
      className={`${write ? "sig " : ""}overflow-visible ${className ?? ""}`}
    >
      {data.glyphs.map((g, i) => {
        const d = 0.18 + g.w / 900;
        const style = {"--t": `${t}s`, "--d": `${d}s`} as CSSProperties;
        t += d * 0.72;
        return (
          <g key={i} style={style}>
            <path
              d={g.d}
              fill="currentColor"
              className={write ? "sig-ink" : ""}
            />
            {write && (
              <path
                d={g.d}
                pathLength={100}
                fill="none"
                strokeWidth={2.4}
                strokeLinecap="round"
                className="sig-light stroke-caramel dark:stroke-lit"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}
