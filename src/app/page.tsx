import type {CSSProperties} from "react";
import {ArrowRight} from "lucide-react";
import Certificates from "@/components/Certificates";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Signature from "@/components/Signature";
import Skills from "@/components/Skills";
import Work from "@/components/Work";
import Writing from "@/components/Writing";
import {site, socials} from "@/data/site";

const after = (t: number) => ({"--t": `${t}s`}) as CSSProperties;

export default function Page() {
  return (
    <>
      <a
        href="#work"
        className="btn fixed top-3 left-3 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Skip to work
      </a>
      <Header />
      <main id="top">
        <section className="wrap flex min-h-svh flex-col justify-center gap-y-12 pt-28 pb-14 lg:gap-y-14">
          <h1>
            <Signature write className="w-full max-w-[72rem]" />
          </h1>
          <div
            className="after-sig grid items-end gap-x-16 gap-y-8 lg:grid-cols-[7fr_5fr]"
            style={after(1.5)}
          >
            <p className="max-w-[24ch] text-[clamp(1.625rem,3.3vw,2.75rem)] leading-[1.15] font-semibold tracking-[-0.03em] text-pretty">
              {site.statement}
            </p>
            <div>
              <p className="max-w-[48ch] text-lg text-soft">{site.intro}</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a className="btn" href="#work">
                  See my work <ArrowRight size={18} />
                </a>
                <a className="btn btn-line" href={site.resume}>
                  Read my resume
                </a>
              </div>
              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2">
                {socials.map(s => (
                  <li key={s.name}>
                    <a className="link" href={s.url}>
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Work />
        <Skills />
        <Experience />
        <Certificates />
        <Writing />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
