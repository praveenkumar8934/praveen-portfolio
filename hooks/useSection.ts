import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
export function useSection() {
  const path = usePathname(),
    [active, set] = useState("home");
  useEffect(() => {
    function update() {
      // Route transitions can briefly retain hidden or detached sections.
      const el = Array.from(document.querySelectorAll("main section[id]"))
        .filter((s) => {
          const rect = s.getBoundingClientRect();
          return rect.height > 0 && rect.top < innerHeight * 0.36;
        })
        .pop();
      set(path === "/" ? el?.id || "home" : path.split("/")[1]);
    }
    update();
    const observer = new ResizeObserver(update);
    const main = document.querySelector("main");
    if (main) observer.observe(main);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [path]);
  return active;
}
