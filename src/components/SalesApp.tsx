import {salesApp} from "@/data/site";

export default function SalesApp() {
  return (
    <article className="wrap grid gap-x-16 gap-y-10 pt-20 lg:grid-cols-[5fr_7fr] lg:pt-28">
      <div>
        <h3 className="h2 !text-[clamp(2rem,3.8vw,3.25rem)]">
          {salesApp.title}
        </h3>
        <p className="mt-4 inline-block rounded-lg bg-hot px-3 py-1 text-[0.9375rem] font-semibold text-[#2b1a10]">
          {salesApp.status}
        </p>
        <p className="mt-5 max-w-[46ch] text-lg text-soft">
          {salesApp.summary}
        </p>
        <p className="mt-3 text-[0.9375rem] font-medium text-accent">
          {salesApp.stack}
        </p>
      </div>
      <dl className="self-end border-b border-line">
        {salesApp.parts.map(p => (
          <div
            key={p.name}
            className="grid gap-x-10 gap-y-1.5 border-t border-line py-6 sm:grid-cols-[4fr_7fr] sm:items-baseline"
          >
            <dt className="text-xl font-semibold tracking-tight">{p.name}</dt>
            <dd className="text-soft">{p.text}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
