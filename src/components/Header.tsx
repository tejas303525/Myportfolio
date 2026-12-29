"use client";
import {useEffect, useRef, useState} from "react";
import {Menu, Moon, Sun, X} from "lucide-react";
import {nav} from "@/data/site";
import Signature from "./Signature";

export default function Header() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 200);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, {passive: true});
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("isDark", String(dark));
    } catch {}
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color] duration-500 ease-out focus-within:translate-y-0 ${
        hidden && !open ? "-translate-y-full" : ""
      } ${solid || open ? "border-line bg-bg" : "border-transparent"}`}
    >
      <div className="wrap flex h-20 items-center justify-between">
        <a
          href="#top"
          aria-label="Tejas Kumar, back to top"
          className="flex items-center gap-1 text-soft"
        >
          <span aria-hidden>&lt;</span>
          <Signature className="h-11 w-auto text-ink" />
          <span aria-hidden>/&gt;</span>
        </a>

        <div className="flex items-center gap-1 lg:gap-7">
          <nav aria-label="Main" className="hidden gap-7 lg:flex">
            {nav.map(n => (
              <a
                key={n.href}
                href={n.href}
                className="text-[0.9375rem] font-medium text-soft transition-colors hover:text-ink"
              >
                {n.name}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Switch between light and dark"
            className="grid size-11 place-items-center rounded-lg text-ink transition-colors hover:bg-band"
          >
            <Sun size={20} className="hidden dark:block" />
            <Moon size={20} className="dark:hidden" />
          </button>
          <button
            ref={button}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-lg hover:bg-band lg:hidden"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      <nav
        id="menu"
        aria-label="Mobile"
        hidden={!open}
        className="wrap pb-8 lg:hidden"
      >
        {nav.map(n => (
          <a
            key={n.href}
            href={n.href}
            onClick={() => setOpen(false)}
            className="block border-t border-line py-3.5 text-2xl font-semibold tracking-tight"
          >
            {n.name}
          </a>
        ))}
      </nav>
    </header>
  );
}
