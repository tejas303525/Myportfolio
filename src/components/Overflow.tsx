"use client";
import {useRef} from "react";
import {gsap, MOTION, useGSAP} from "./motion";

// The payload from the Protostar stack 4 write-up: 64 bytes of buffer, 8 of
// padding and 4 of saved ebp, then the return address.
const BYTES = 80;
const RET = 76;
const parts = [
  {name: "Return address", size: 4, from: 76},
  {name: "Saved ebp", size: 4, from: 72},
  {name: "Padding", size: 8, from: 64},
  {name: "Buffer", size: 64, from: 0}
];

export default function Overflow() {
  const root = useRef<HTMLElement>(null);
  const count = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const cells = gsap.utils.toArray<HTMLElement>("[data-byte]");
      const fill = (n: number) => {
        cells.forEach(c =>
          c.toggleAttribute("data-on", Number(c.dataset.byte) < n)
        );
        if (count.current) count.current.textContent = String(Math.min(n, RET));
      };
      gsap.matchMedia().add(MOTION, () => {
        const s = {n: 0};
        fill(0);
        gsap.to(s, {
          n: BYTES,
          ease: "none",
          onUpdate: () => fill(Math.round(s.n)),
          scrollTrigger: {
            trigger: root.current,
            start: "top 75%",
            end: "bottom 65%",
            scrub: 0.3
          }
        });
        return () => fill(BYTES);
      });
    },
    {scope: root}
  );

  return (
    <figure ref={root}>
      <div className="grid gap-1.5 rounded-xl bg-band p-4 sm:p-6" aria-hidden>
        {parts.map(p => (
          <div
            key={p.name}
            className="grid grid-cols-[1fr_6.5rem] items-end gap-4 sm:grid-cols-[1fr_8.5rem]"
          >
            <div className="grid grid-cols-8 gap-1.5 [direction:ltr]">
              {Array.from({length: p.size}, (_, i) => {
                // Rows run upward: the lowest addresses sit at the bottom.
                const row = Math.ceil(p.size / 8) - 1 - Math.floor(i / 8);
                const n = p.from + row * 8 + (i % 8);
                return (
                  <span
                    key={n}
                    data-byte={n}
                    data-on=""
                    className={`grid aspect-square place-items-center rounded-[5px] border border-line font-mono text-xs text-transparent transition-colors duration-200 sm:text-sm ${
                      n >= RET
                        ? "data-on:border-hot data-on:bg-hot"
                        : "data-on:border-caramel data-on:bg-cocoa data-on:text-white"
                    }`}
                  >
                    {n < RET ? "A" : ""}
                  </span>
                );
              })}
            </div>
            <span className="text-[0.8125rem] leading-tight font-medium sm:text-[0.9375rem]">
              {p.name}
              <span className="block font-normal text-soft">
                {p.size} bytes
              </span>
            </span>
          </div>
        ))}
      </div>
      <figcaption className="mt-5 max-w-[52ch] text-pretty text-soft">
        <span className="font-semibold text-ink tabular-nums">
          <span ref={count}>{RET}</span> bytes
        </span>{" "}
        written. After 76, the next four replace the return address, and the
        program jumps wherever you choose. That is Protostar stack 4.
      </figcaption>
    </figure>
  );
}
