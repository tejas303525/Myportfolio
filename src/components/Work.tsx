import {ArrowUpRight} from "lucide-react";
import {builds, site} from "@/data/site";
import Operations from "./Operations";
import SalesApp from "./SalesApp";
import Websites from "./Websites";

export default function Work() {
  return (
    <section id="work" className="scroll-mt-0">
      <span id="opensource" />
      <div className="wrap pt-24 pb-14 lg:pt-36">
        <h2 className="h2">Things I&rsquo;ve built</h2>
      </div>
      <Operations />
      <SalesApp />
      <Websites />
      <div className="wrap pt-24 lg:pt-32">
        <h3 className="h3">Smaller projects</h3>
        <ul className="mt-8 border-b border-line">
          {builds.map(b => (
            <li key={b.name} className="border-t border-line">
              <a
                href={b.url}
                className="group relative grid gap-x-10 gap-y-1.5 py-6 lg:grid-cols-[4fr_6fr_3fr_auto] lg:items-baseline"
              >
                <span
                  aria-hidden
                  className="absolute inset-y-0 -inset-x-5 -z-10 origin-bottom scale-y-0 rounded-lg bg-band transition-transform duration-400 ease-out group-hover:scale-y-100 max-lg:hidden"
                />
                <span className="text-xl font-semibold tracking-tight">
                  {b.name}
                </span>
                <span className="text-soft">{b.text}</span>
                <span className="text-[0.9375rem] font-medium text-accent">
                  {b.stack}
                </span>
                <ArrowUpRight
                  size={22}
                  className="self-center text-soft transition-[translate,color] duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-ink max-lg:hidden"
                />
              </a>
            </li>
          ))}
        </ul>
        <a
          className="link mt-8 inline-block"
          href={`${site.github}?tab=repositories`}
        >
          See every repository on GitHub
        </a>
      </div>
    </section>
  );
}
