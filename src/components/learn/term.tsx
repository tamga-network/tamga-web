"use client";

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";

/**
 * Satır içi terim: altı noktalı sözcük + kısa açıklama balonu. Üzerine gelince, odaklanınca ya da dokununca açılır;
 * Enter/Boşluk açar-kapatır, Esc ve dışarı tıklama kapatır.
 *
 *   <Term tip="Bir verinin parmak izi: veri değişirse özet de değişir.">hash</Term>
 *   <Term tip="…" en="trust list">güven listesi</Term>   // Türkçe sayfada İngilizce karşılık balonda da görünür
 *
 * Okuma sırası: sözcük cümlenin içinde düz metindir (düğme öğesi değil; metin çıkaran araçlar onu atmaz). Açıklama cümleye
 * gömülmez: ekran okuyucu için `aria-describedby` ile sayfa sonundaki gizli bir öğeye bağlanır (yalnız tarayıcıda, sunucu
 * HTML'inde yok); görünen balon yalnız açıkken çizilir ve ekran okuyucudan gizlidir (iki kez okunmasın). Kapalı balon yer
 * kaplamaz — telefonda sayfayı yana genişletmez; açık balon ekranın sağından taşarsa sola kaydırılır.
 */
export function Term({ children, tip, en }: { children: ReactNode; tip: string; en?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [shift, setShift] = useState(0);
  const id = useId();
  const ref = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  // Dokunuşta önce odak (açar) sonra tıklama gelir; tıklama, dokunuştan ÖNCEKİ duruma göre aç/kapa yapar.
  const wasOpen = useRef<boolean | null>(null);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // Açık balon ekranın sağından taşmasın (8 px pay).
  useLayoutEffect(() => {
    if (!open) {
      setShift(0);
      return;
    }
    const r = tipRef.current?.getBoundingClientRect();
    if (!r) return;
    const over = r.right - (document.documentElement.clientWidth - 8);
    if (over > 0) setShift(-Math.min(over, Math.max(0, r.left - 8)));
  }, [open]);

  const onKeyDown = (e: KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setOpen((v) => !v);
    }
  };

  return (
    <span
      ref={ref}
      className="relative inline"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        role="button"
        tabIndex={0}
        aria-describedby={mounted ? id : undefined}
        aria-expanded={open}
        onPointerDown={() => {
          wasOpen.current = open;
        }}
        onClick={() => {
          const before = wasOpen.current ?? open;
          wasOpen.current = null;
          setOpen(!before);
        }}
        onKeyDown={onKeyDown}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        className="learn-term cursor-help rounded-sm underline decoration-primary/60 decoration-dotted decoration-[1.5px] underline-offset-[3px] transition-colors hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {children}
      </span>
      {open ? (
        <span
          ref={tipRef}
          aria-hidden
          style={shift ? { left: `${shift}px` } : undefined}
          className="learn-term-tip pointer-events-none absolute left-0 top-[calc(100%+6px)] z-30 w-max max-w-[min(20rem,80vw)] rounded-lg border border-border bg-background-elevated px-3 py-2 text-left text-[13px] font-normal leading-relaxed text-foreground shadow-soft"
        >
          {en ? <span className="mb-0.5 block font-mono text-[11px] uppercase tracking-[0.08em] text-primary">{en}</span> : null}
          {tip}
        </span>
      ) : null}
      {mounted
        ? createPortal(
            <span id={id} hidden>
              {en ? `${en}: ` : ""}
              {tip}
            </span>,
            document.body,
          )
        : null}
    </span>
  );
}
