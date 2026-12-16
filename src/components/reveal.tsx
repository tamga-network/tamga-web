"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/*
 * Bölüm girişi: görünür alana girince bir kez yukarı kayarak belirir (0.6 s, ease-out, 20 px; isteğe bağlı gecikme).
 * Hareket CSS geçişidir (globals.css `[data-reveal]`); JavaScript'in tek işi, sayfadaki bütün bölümler için ORTAK tek bir
 * IntersectionObserver ile öğeye `data-reveal="in"` yazmak ve izlemeyi bırakmaktır. Bölüm başına animasyon motoru yok
 * (eskiden her bölüm bir framer-motion öğesiydi; telefonda ana iş parçacığını meşgul ediyordu).
 * Hareket azaltılmışsa ya da betik çalışmıyorsa içerik doğrudan görünür (CSS).
 */
let shared: IntersectionObserver | null = null;

function observer(): IntersectionObserver | null {
  if (typeof IntersectionObserver === "undefined") return null;
  shared ??= new IntersectionObserver(
    (entries, io) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        (e.target as HTMLElement).dataset.reveal = "in";
        io.unobserve(e.target);
      }
    },
    // framer-motion'daki viewport.margin "-80px" ile aynı: öğe görünür alana 80 px girince başlar.
    { rootMargin: "-80px" },
  );
  return shared;
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = observer();
    if (!io) {
      el.dataset.reveal = "in";
      return;
    }
    io.observe(el);
    return () => io.unobserve(el);
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      data-reveal="wait"
      style={delay ? ({ "--reveal-delay": `${delay}s` } as CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
