"use client";
import {useRef} from "react";
import {timeline} from "@/data/site";
import {gsap, MOTION, useGSAP} from "./motion";

export default function Experience() {
  const root = useRef<HTMLElement>(null);
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION, () => {
        gsap.from("[data-rail]", {
          scaleY: 0,
          transformOrigin: "50% 0%",
          ease: "none",
          scrollTrigger: {
            trigger: "ol",
            start: "top 65%",
            end: "bottom 65%",
            scrub: 0.4
          }
        });
      });
    },
    {scope: root}
  );
  return (
    <section id="experience" ref={root} className="wrap pt-28 lg:pt-44">
      <h2 className="h2">Experience and education</h2>
      <ol className="relative mt-14">
        <span
          aria-hidden
          className="absolute top-2 bottom-2 left-[2.125rem] w-0.5 bg-line lg:left-[calc(25%+2.125rem)]"
        />
        <span
          aria-hidden
          data-rail
          className="absolute top-2 bottom-2 left-[2.125rem] w-0.5 bg-caramel lg:left-[calc(25%+2.125rem)]"
        />
        {timeline.map(t => (
          <li
            key={t.what}
            className="relative grid grid-cols-[4.375rem_1fr] gap-x-6 pb-16 last:pb-0 lg:grid-cols-[25%_4.375rem_1fr] lg:gap-x-0"
          >
            <p className="col-start-2 text-[0.9375rem] font-medium text-accent lg:col-start-1 lg:row-start-1 lg:pt-5">
              {t.when}
            </p>
            <div className="col-start-1 row-span-2 row-start-1 lg:col-start-2 lg:row-span-1">
              <span className="grid size-[4.375rem] place-items-center overflow-hidden rounded-xl border border-line bg-white p-1.5">
                <img
                  src={t.logo}
                  alt=""
                  loading="lazy"
                  className="max-h-full object-contain"
                />
              </span>
            </div>
            <div className="col-start-2 lg:col-start-3 lg:pl-10">
              <h3 className="h3">{t.what}</h3>
              <p className="mt-1 text-lg font-medium">{t.where}</p>
              <p className="mt-3 max-w-[62ch] text-soft">{t.text}</p>
              {t.points && (
                <ul className="mt-4 max-w-[62ch] list-disc space-y-2 pl-5 text-soft marker:text-lit">
                  {t.points.map(p => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
