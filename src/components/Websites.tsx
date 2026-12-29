"use client";
import {useRef, useState} from "react";
import {ArrowUpRight} from "lucide-react";
import {websites} from "@/data/site";
import {gsap, MOTION, ScrollTrigger, useGSAP} from "./motion";

function Bar({address}: {address: string}) {
  return (
    <div className="flex h-11 items-center gap-3 border-b border-line bg-band px-4">
      <span aria-hidden className="flex gap-1.5">
        <i className="size-2.5 rounded-full bg-line" />
        <i className="size-2.5 rounded-full bg-line" />
        <i className="size-2.5 rounded-full bg-line" />
      </span>
      <span className="truncate text-[0.9375rem] text-soft">{address}</span>
    </div>
  );
}

const FRAME =
  "overflow-hidden rounded-xl border border-line bg-bg shadow-[0_40px_80px_-30px_rgb(60_34_14/0.45)]";

/** One browser window: as you read, it visits each site and scrolls it. */
export default function Websites() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>("[data-site]");
      // Moves a page up inside its frame, as if someone were scrolling it.
      const scroll = (img: HTMLElement, trigger: ScrollTrigger.Vars) =>
        gsap.to(img, {
          y: () => img.parentElement!.offsetHeight - img.offsetHeight,
          ease: "none",
          scrollTrigger: {scrub: 0.4, invalidateOnRefresh: true, ...trigger}
        });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        items.forEach((item, i) =>
          ScrollTrigger.create({
            trigger: item,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: self => self.isActive && setActive(i)
          })
        );
      });
      mm.add(`${MOTION} and (min-width: 1024px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-page]").forEach((img, i) =>
          scroll(img, {
            trigger: items[i],
            start: "top 5%",
            end: "bottom 55%"
          })
        );
      });
      mm.add(`${MOTION} and (max-width: 1023px)`, () => {
        gsap.utils.toArray<HTMLElement>("[data-page-small]").forEach(img =>
          scroll(img, {
            trigger: img.parentElement!,
            start: "top 60%",
            end: "bottom 10%"
          })
        );
      });
    },
    {scope: root}
  );

  return (
    <div
      ref={root}
      className="wrap grid gap-x-16 pt-24 lg:grid-cols-[7fr_5fr] lg:pt-20"
    >
      <div className="max-lg:hidden">
        <div className="sticky top-0 flex h-screen items-center">
          <div className={`w-full ${FRAME}`}>
            <Bar address={websites[active].address} />
            <div className="relative h-[min(66vh,40rem)] overflow-hidden">
              {websites.map((w, i) => (
                <div
                  key={w.name}
                  className={`absolute inset-0 overflow-hidden transition-[clip-path] duration-700 ease-out motion-reduce:transition-none ${
                    i <= active
                      ? "[clip-path:inset(0)]"
                      : "[clip-path:inset(100%_0_0_0)]"
                  }`}
                >
                  <img
                    data-page
                    src={w.image}
                    width={1200}
                    height={3000}
                    loading="lazy"
                    alt={i === active ? `The ${w.name} website` : ""}
                    className="w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        {websites.map(w => (
          <article
            key={w.name}
            data-site
            className="flex flex-col justify-center pb-20 last:pb-0 lg:min-h-screen lg:py-24 lg:last:pb-24"
          >
            <div className={`mb-8 lg:hidden ${FRAME}`}>
              <Bar address={w.address} />
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  data-page-small
                  src={w.image}
                  width={1200}
                  height={3000}
                  loading="lazy"
                  alt={`The ${w.name} website`}
                  className="w-full"
                />
              </div>
            </div>
            <h3 className="h3">{w.name} website</h3>
            <p className="mt-4 max-w-[52ch] text-lg text-soft">{w.text}</p>
            <ul className="mt-5 max-w-[52ch] list-disc space-y-2.5 pl-5 marker:text-lit">
              {w.points.map(p => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="mt-5 text-[0.9375rem] font-medium text-accent">
              {w.stack}
            </p>
            <a
              className="btn btn-line mt-7 self-start"
              href={`https://${w.address}`}
            >
              Visit {w.address} <ArrowUpRight size={18} />
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
