"use client";
import {useRef, useState, type KeyboardEvent} from "react";
import {operations} from "@/data/site";
import {gsap, MOTION, useGSAP} from "./motion";

const {screens} = operations;

/** The operations software, with its real screens to click through. */
export default function Operations() {
  const root = useRef<HTMLElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        // The app window swings up to face you, like opening a laptop.
        gsap.from("[data-open]", {
          rotateX: 34,
          scale: 0.92,
          transformOrigin: "50% 100%",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-stage]",
            start: "top bottom",
            end: "top 35%",
            scrub: 0.4
          }
        });
      });
    },
    {scope: root}
  );

  const onKey = (e: KeyboardEvent) => {
    const step = {ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1}[
      e.key
    ];
    if (!step) return;
    e.preventDefault();
    const next = (active + step + screens.length) % screens.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <article ref={root} className="bg-band py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-[5fr_7fr]">
          <h3 className="h2 !text-[clamp(2rem,3.8vw,3.25rem)]">
            {operations.title}
          </h3>
          <div>
            <p className="max-w-[60ch] text-lg text-soft">
              {operations.summary}
            </p>
            <p className="mt-3 text-[0.9375rem] font-medium text-accent">
              {operations.stack}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-x-12 lg:mt-16 lg:grid-cols-[3fr_9fr] lg:items-center">
          <div>
            <div
              role="tablist"
              aria-label="Screens of the operations software"
              onKeyDown={onKey}
              className="flex flex-wrap gap-2 lg:flex-col"
            >
              {screens.map((s, i) => (
                <button
                  key={s.name}
                  ref={el => {
                    tabs.current[i] = el;
                  }}
                  id={`ops-tab-${i}`}
                  role="tab"
                  type="button"
                  aria-selected={i === active}
                  aria-controls="ops-screen"
                  tabIndex={i === active ? 0 : -1}
                  onClick={() => setActive(i)}
                  className={`min-h-11 cursor-pointer rounded-lg px-4 text-left text-[0.9375rem] font-semibold lg:text-lg transition-colors duration-200 ${
                    i === active
                      ? "bg-fill text-white"
                      : "text-soft hover:bg-bg hover:text-ink"
                  }`}
                >
                  {s.name}
                </button>
              ))}
            </div>

            <p className="mt-5 min-h-[10rem] max-w-[68ch] sm:min-h-[5.5rem] lg:min-h-[15rem]">
              {screens[active].text}
            </p>
          </div>
          <div
            id="ops-screen"
            role="tabpanel"
            aria-labelledby={`ops-tab-${active}`}
          >
            <div data-stage className="max-lg:mt-4 [perspective:1600px]">
              <div
                data-open
                className="relative aspect-[8/5] overflow-hidden rounded-xl border border-line bg-white shadow-[0_40px_80px_-30px_rgb(60_34_14/0.45)]"
              >
                {screens.map((s, i) => (
                  <img
                    key={s.name}
                    src={s.image}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    alt={
                      i === active
                        ? `${s.name} screen of the operations software, with sample data`
                        : ""
                    }
                    aria-hidden={i !== active}
                    className={`absolute inset-0 size-full transition-[clip-path] duration-700 ease-out motion-reduce:transition-none ${
                      i <= active
                        ? "[clip-path:inset(0)]"
                        : "[clip-path:inset(0_0_0_100%)]"
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
        <p className="mt-10 max-w-[68ch] text-soft">
          {operations.beyond} The screens above show sample data.
        </p>
      </div>
    </article>
  );
}
