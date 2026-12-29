import posts from "@/data/posts.json";
import Overflow from "./Overflow";

const month = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
  timeZone: "UTC"
});

export default function Writing() {
  return (
    <section id="blogs" className="wrap pt-28 lg:pt-44">
      <h2 className="h2">Writing</h2>
      <p className="mt-5 max-w-[60ch] text-lg text-soft">
        I write up what I learn on Medium: exploit walkthroughs, Linux oddities
        and the odd news story.
      </p>
      <div className="mt-12 grid gap-x-16 gap-y-14 lg:grid-cols-2">
        <div className="lg:sticky lg:top-24 lg:self-start">
          <Overflow />
        </div>
        <ul className="border-b border-line lg:self-start">
          {posts.map(p => (
            <li key={p.url} className="border-t border-line">
              <a
                href={p.url}
                className="group flex items-baseline justify-between gap-6 py-4.5"
              >
                <span className="text-lg leading-snug font-medium underline decoration-transparent decoration-[1.5px] underline-offset-[0.3em] transition-[text-decoration-color] duration-300 group-hover:decoration-lit">
                  {p.title}
                </span>
                <time
                  dateTime={p.date}
                  className="shrink-0 text-[0.9375rem] text-soft tabular-nums"
                >
                  {month.format(new Date(p.date))}
                </time>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
