import {skills} from "@/data/site";
import DeskScene from "./DeskScene";

export default function Skills() {
  return (
    <section id="skills" className="wrap pt-28 lg:pt-44">
      <h2 className="h2">What I do</h2>
      <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <DeskScene />
        </div>
        <ul>
          {skills.map(s => (
            <li
              key={s.name}
              className="border-t border-line py-9 first:border-0 first:pt-0"
            >
              <h3 className="h3">{s.name}</h3>
              <p className="mt-3 max-w-[58ch] text-lg text-soft">{s.text}</p>
              <p className="mt-4 max-w-[58ch] font-medium text-accent">
                {s.tools}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
