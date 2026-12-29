"use client";
import {useEffect, useRef} from "react";
import type {AnimationItem} from "lottie-web";

/** The coder and the cat. Loads when near, plays only while visible. */
export default function DeskScene() {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let anim: AnimationItem | undefined;
    let visible = false;
    let loading = false;
    let gone = false;

    const load = async () => {
      loading = true;
      const [{default: lottie}, {default: data}] = await Promise.all([
        import("lottie-web/build/player/lottie_light"),
        import("@/assets/codingPerson.json")
      ]);
      if (gone) return;
      anim = lottie.loadAnimation({
        container: el,
        renderer: "svg",
        autoplay: false,
        animationData: data
      });
      if (still) anim.goToAndStop(120, true);
      else if (visible) anim.play();
    };

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !loading) load();
        if (still) return;
        if (visible) anim?.play();
        else anim?.pause();
      },
      {rootMargin: "200px"}
    );
    io.observe(el);
    return () => {
      gone = true;
      io.disconnect();
      anim?.destroy();
    };
  }, []);

  return (
    <div
      role="img"
      aria-label="Illustration of someone coding at a desk with a cat asleep underneath"
      className="overflow-hidden rounded-xl bg-sand p-4"
    >
      <div ref={box} className="aspect-[4/3]" />
    </div>
  );
}
