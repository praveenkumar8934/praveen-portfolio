"use client";
import dynamic from "next/dynamic";
import { useEffect, useState, useRef } from "react";
import { Skeleton } from "../ui/skeleton";
const Contact = dynamic(() => import("./Contact"), {
  loading: () => <Skeleton />,
});
export default function Inquiry({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLDivElement>(null),
    [near, set] = useState(false),
    [service, choose] = useState("");
  useEffect(() => {
    function select(e: MouseEvent) {
      const v = (e.target as Element).closest<HTMLElement>("[data-service]")
        ?.dataset.service;
      if (v) {
        choose(v);
        set(true);
      }
    }
    document.addEventListener("click", select);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          set(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px" },
    );
    observer.observe(ref.current!);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", select);
    };
  }, []);
  return (
    <div ref={ref} style={{ minHeight: 700 }}>
      {near ? <Contact ready={ready} service={service} /> : <Skeleton />}
    </div>
  );
}
