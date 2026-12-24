import { useEffect, useRef } from "react";

// A line drawing of a whitewashed Dodecanese house by the sea. On larger screens it
// turns a few degrees as the page scrolls. On phones, and for anyone who prefers less
// motion, it stays still.
export function IslandHouse({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const motion = window.matchMedia(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
    );
    if (!motion.matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const box = element.getBoundingClientRect();
      const progress = (window.innerHeight - box.top) / (window.innerHeight + box.height);
      const clamped = Math.min(1, Math.max(0, progress));
      element.style.setProperty("--turn", `${(clamped - 0.5) * 24}deg`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={`island-house ${className ?? ""}`} aria-hidden="true">
      <svg
        viewBox="0 0 640 420"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-auto w-full"
      >
        <g className="island-house__sea" strokeWidth={1.6}>
          <path d="M20 352 Q 60 346 100 352 T 180 352 T 260 352 T 340 352 T 420 352 T 500 352 T 580 352 T 620 352" />
          <path
            d="M60 372 Q 100 366 140 372 T 220 372 T 300 372 T 380 372 T 460 372 T 540 372 T 600 372"
            opacity={0.7}
          />
          <path
            d="M110 392 Q 150 387 190 392 T 270 392 T 350 392 T 430 392 T 510 392"
            opacity={0.45}
          />
        </g>
        <g stroke="currentColor" strokeWidth={2.2}>
          <path d="M40 318 L 520 318 L 575 290" />
          <path d="M80 318 L 80 330 L 520 330 L 520 318" opacity={0.5} />
          <path d="M70 318 L 70 228 L 170 228 L 170 318 M70 236 L 170 236 M70 228 L 96 214 L 170 214" />
          <path d="M30 318 L 30 306 L 42 306 L 42 294 L 54 294 L 54 282 L 66 282 L 66 270" />
          <path d="M170 318 L 170 168 L 400 168 L 400 318" />
          <path d="M166 168 L 166 156 L 404 156 L 404 168" />
          <path d="M400 318 L 470 283 L 470 133 L 400 168" />
          <path d="M404 156 L 474 121 L 474 133 M166 156 L 236 121 L 474 121" />
          <path d="M220 156 L 220 104 L 300 104 L 300 156 M300 104 L 330 89 L 330 141 L 300 156" />
          <path d="M216 104 L 216 96 L 304 96 L 304 104 M216 96 L 246 81 L 334 81 L 334 89 L 304 104" />
          <path d="M430 128 L 430 104 L 446 104 L 446 120 M426 104 L 450 104" />
          <path d="M254 318 L 254 312 L 316 312 L 316 318" />
        </g>
        <g className="island-house__blue" strokeWidth={2.2}>
          <rect x="95" y="258" width="26" height="32" />
          <rect x="248" y="118" width="22" height="26" />
          <rect x="200" y="196" width="34" height="42" />
          <rect x="330" y="196" width="34" height="42" />
          <path d="M262 318 L 262 252 Q 262 228 285 228 Q 308 228 308 252 L 308 318" />
          <path d="M420 200 L 446 187 L 446 225 L 420 238 Z M420 262 L 446 249 L 446 270 L 420 283 Z" />
          <path
            d="M108 258 L108 290 M95 274 L121 274 M217 196 L217 238 M200 217 L234 217 M347 196 L347 238 M330 217 L364 217 M285 230 L 285 318"
            strokeWidth={1.4}
          />
        </g>
        <g className="island-house__wood" strokeWidth={2.2}>
          <path d="M340 156 L 340 112 M394 156 L 394 112 M340 112 L 394 112 L 452 83 M340 112 L 398 83 L 452 83" />
          <path
            d="M352 106 L 406 106 M364 100 L 418 100 M376 94 L 430 94 M388 88 L 442 88"
            strokeWidth={1.4}
          />
          <path d="M172 318 C 176 290 168 262 180 236 C 186 222 184 206 190 192" strokeWidth={2} />
        </g>
        <g className="island-house__flowers">
          <circle cx="176" cy="200" r="7" />
          <circle cx="186" cy="188" r="6" />
          <circle cx="174" cy="214" r="6" />
          <circle cx="190" cy="204" r="5" />
          <circle cx="182" cy="226" r="5" />
          <circle cx="196" cy="182" r="4" />
          <circle cx="172" cy="236" r="4" />
          <circle cx="198" cy="194" r="4" />
          <circle cx="164" cy="222" r="5" />
        </g>
        <path
          className="island-house__pot"
          d="M326 318 L 322 300 L 346 300 L 342 318 Z"
          strokeWidth={2}
        />
        <path
          className="island-house__leaves"
          d="M334 300 C 330 290 336 282 334 274 M334 300 C 342 292 344 286 350 282 M334 300 C 326 294 322 288 318 286"
          strokeWidth={1.8}
        />
      </svg>
    </div>
  );
}
