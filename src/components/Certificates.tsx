import {Award} from "lucide-react";
import {certificates} from "@/data/site";

export default function Certificates() {
  return (
    <section id="achievements" className="wrap pt-28 lg:pt-44">
      <h2 className="h2">Certifications</h2>
      <ul className="mt-12 grid gap-x-16 lg:grid-cols-2">
        {certificates.map(c => (
          <li key={c.name} className="flex gap-6 border-t border-line py-7">
            <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-white p-1.5 not-dark:border not-dark:border-line">
              {c.logo ? (
                <img
                  src={c.logo}
                  alt=""
                  loading="lazy"
                  className="max-h-full object-contain"
                />
              ) : (
                <Award size={34} className="text-cocoa" aria-hidden />
              )}
            </span>
            <div>
              <h3 className="text-xl leading-snug font-semibold tracking-tight">
                {c.name}
              </h3>
              <p className="mt-1 text-soft">{c.issuer}</p>
              {c.links.length > 0 && (
                <p className="mt-2 flex gap-5 text-[0.9375rem]">
                  {c.links.map(l => (
                    <a
                      key={l.name}
                      className="link"
                      href={l.url}
                      aria-label={`${l.name}: ${c.name}`}
                    >
                      {l.name}
                    </a>
                  ))}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
