import { useCallback, useEffect, useRef, useState } from "react";
import { example, roleOf, type UserRole } from "@/data/roles";

/** Drag the glass over a report; it shows what the sentence beneath means for the chosen reader. */
export function Lens({ role }: { role: UserRole }) {
  const box = useRef<HTMLDivElement>(null);
  const glass = useRef<HTMLDivElement>(null);
  const lines = useRef<(HTMLButtonElement | null)[]>([]);
  const target = useRef({ x: 0, y: 0 });
  const now = useRef({ x: 0, y: 0 });
  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false);

  const aim = useCallback((x: number, y: number) => {
    if (!box.current || !glass.current) return;
    const r = glass.current.offsetWidth / 2;
    const { width, height } = box.current.getBoundingClientRect();
    target.current = { x: Math.max(r * 0.7, Math.min(width - r * 0.7, x)), y: Math.max(r * 0.9, Math.min(height - r * 0.35, y)) };
    // The nearest sentence to the centre of the glass is the one being read.
    let best = 0;
    let gap = Infinity;
    lines.current.forEach((el, i) => {
      if (!el) return;
      const mid = el.offsetTop + el.offsetHeight / 2;
      if (Math.abs(mid - target.current.y) < gap) {
        gap = Math.abs(mid - target.current.y);
        best = i;
      }
    });
    setActive(best);
  }, []);

  const aimAt = useCallback((i: number) => {
    const el = lines.current[i];
    if (!el || !box.current) return;
    aim(box.current.offsetWidth * (box.current.offsetWidth < 640 ? 0.68 : 0.76), el.offsetTop + el.offsetHeight / 2);
  }, [aim]);

  useEffect(() => {
    aimAt(0);
    now.current = { ...target.current };
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const tick = () => {
      const k = still ? 1 : 0.13;
      now.current.x += (target.current.x - now.current.x) * k;
      now.current.y += (target.current.y - now.current.y) * k;
      if (glass.current) glass.current.style.transform = `translate(${now.current.x}px, ${now.current.y}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(tick);
    };
    tick();
    const onResize = () => aimAt(0);
    addEventListener("resize", onResize);
    document.fonts?.ready.then(onResize);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", onResize);
    };
  }, [aimAt]);

  const point = (e: React.PointerEvent) => {
    const b = box.current!.getBoundingClientRect();
    aim(e.clientX - b.left, e.clientY - b.top);
  };

  return (
    <div
      ref={box}
      onPointerMove={(e) => (e.pointerType === "mouse" || held) && point(e)}
      onPointerUp={() => setHeld(false)}
      onPointerCancel={() => setHeld(false)}
      className="relative pb-6 pt-10 md:cursor-none md:pb-10 md:pt-20"
    >
      <div className="space-y-6 md:space-y-8">
        {example.map((s, i) => (
          <button
            key={s.news}
            ref={(el) => (lines.current[i] = el)}
            type="button"
            onFocus={() => aimAt(i)}
            onClick={() => aimAt(i)}
            aria-label={`${s.news} For ${roleOf(role).as}: ${s.means[role]}`}
            className={`block max-w-[24ch] text-left font-news text-[1.9rem] leading-[1.12] tracking-[-0.015em] transition-colors duration-500 md:max-w-[27ch] md:cursor-none md:text-[clamp(2.4rem,4.4vw,4rem)] ${
              i === active ? "text-ink" : "text-ink/70"
            }`}
          >
            {s.news}
          </button>
        ))}
      </div>
      <div
        ref={glass}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (e.pointerType === "mouse") return;
          e.currentTarget.releasePointerCapture?.(e.pointerId);
          setHeld(true);
        }}
        className="glass handled absolute left-0 top-0 grid h-52 w-52 touch-none place-items-center rounded-full text-center text-white will-change-transform md:h-[22rem] md:w-[22rem]"
      >
        <p key={`${active}-${role}`} className="lens-text px-7 text-[1.05rem] font-bold leading-snug md:px-12 md:text-[1.7rem] md:leading-[1.2]">
          {example[active].means[role]}
        </p>
      </div>
    </div>
  );
}
