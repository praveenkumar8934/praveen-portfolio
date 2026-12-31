"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function Effects() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    let gone = false,
      cleanup = () => {};
    function start() {
      Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
        ([{ gsap }, { ScrollTrigger }]) => {
          if (gone) return;
          gsap.registerPlugin(ScrollTrigger);
          const ctx = gsap.context(() => {
            document
              .querySelectorAll(".block-section h2,.step")
              .forEach((el) =>
                gsap.from(el, {
                  y: 28,
                  duration: 0.65,
                  scrollTrigger: { trigger: el, start: "top 95%", once: true },
                }),
              );
          });
          cleanup = () => ctx.revert();
        },
      );
    }
    window.addEventListener("scroll", start, { once: true, passive: true });
    function move(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest<HTMLElement>(".magnet,.tilt");
      if (!el) return;
      const b = el.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width,
        y = (e.clientY - b.top) / b.height;
      el.style.setProperty("--x", x * 100 + "%");
      el.style.setProperty("--y", y * 100 + "%");
      el.style.transform = el.matches(".magnet")
        ? "translate(" + (x - 0.5) * 8 + "px," + (y - 0.5) * 8 + "px)"
        : "perspective(950px) rotateY(" +
          (x - 0.5) * 3 +
          "deg) rotateX(" +
          (y - 0.5) * -3 +
          "deg)";
      el.onpointerleave = () => {
        el.style.transform = "";
      };
    }
    document.addEventListener("pointermove", move);
    return () => {
      gone = true;
      window.removeEventListener("scroll", start);
      cleanup();
      document.removeEventListener("pointermove", move);
    };
  }, [path]);
  return null;
}
