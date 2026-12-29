"use client";
import {useState} from "react";
import {Check, Copy} from "lucide-react";
import {site, socials} from "@/data/site";

export default function Contact() {
  const [status, setStatus] = useState<"" | "copied" | "failed">("");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    setTimeout(() => setStatus(""), 2500);
  };

  return (
    <section
      id="contact"
      className="mt-28 scroll-mt-0 overflow-hidden bg-cocoa text-white lg:mt-44"
    >
      <div className="wrap grid items-end gap-x-12 gap-y-14 pt-20 lg:grid-cols-[7fr_5fr] lg:pt-28">
        <div className="lg:pb-28">
          <h2 className="h2">Have a project, or just want to say hi?</h2>
          <p className="mt-6 max-w-[50ch] text-lg text-[#ecdcc6]">
            My inbox is open to everyone, and I&rsquo;m open to new
            opportunities.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-4">
            <a
              href={`mailto:${site.email}`}
              className="text-[clamp(1.25rem,3.2vw,2.25rem)] font-semibold tracking-tight underline decoration-white/40 decoration-2 underline-offset-[0.3em] transition-colors hover:decoration-white"
            >
              {site.email}
            </a>
            <button
              type="button"
              onClick={copy}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-medium shadow-[inset_0_0_0_1.5px_rgb(255_255_255/0.4)] transition-colors hover:bg-white hover:text-cocoa"
            >
              {status === "copied" ? <Check size={18} /> : <Copy size={18} />}
              <span aria-live="polite">
                {status === "copied"
                  ? "Copied"
                  : status === "failed"
                    ? "Couldn't copy, select it instead"
                    : "Copy email"}
              </span>
            </button>
          </div>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {socials.map(s => (
              <li key={s.name}>
                <a
                  href={s.url}
                  className="inline-block py-1 text-lg font-medium underline decoration-white/40 decoration-[1.5px] underline-offset-[0.35em] transition-colors hover:decoration-white"
                >
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <img
          src="/img/contact.svg"
          alt=""
          loading="lazy"
          className="mx-auto w-full max-w-md"
        />
      </div>
    </section>
  );
}
