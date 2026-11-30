"use client";

import { useRef } from "react";
import { dragCrop, type Crop, type CropHandle as Handle } from "@/lib/translate/ocrPrep";

const HANDLES: { h: Handle; cls: string }[] = [
  { h: "nw", cls: "-top-3 -left-3 cursor-nwse-resize" },
  { h: "ne", cls: "-top-3 -right-3 cursor-nesw-resize" },
  { h: "sw", cls: "-bottom-3 -left-3 cursor-nesw-resize" },
  { h: "se", cls: "-right-3 -bottom-3 cursor-nwse-resize" },
  { h: "n", cls: "-top-3 left-1/2 -translate-x-1/2 cursor-ns-resize" },
  { h: "s", cls: "-bottom-3 left-1/2 -translate-x-1/2 cursor-ns-resize" },
  { h: "w", cls: "top-1/2 -left-3 -translate-y-1/2 cursor-ew-resize" },
  { h: "e", cls: "top-1/2 -right-3 -translate-y-1/2 cursor-ew-resize" },
];

/**
 * A photo with a touch-friendly crop frame: drag inside to move, drag a
 * corner or edge handle to resize. The area outside the frame is dimmed.
 */
export function CropBox({ src, crop, onChange, label }: { src: string; crop: Crop; onChange: (c: Crop) => void; label: string }) {
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef<{ handle: Handle; x: number; y: number; start: Crop } | null>(null);

  const down = (handle: Handle) => (e: React.PointerEvent) => {
    e.preventDefault();
    e.stopPropagation();
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { handle, x: e.clientX, y: e.clientY, start: crop };
  };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    const r = box.current?.getBoundingClientRect();
    if (!d || !r) return;
    onChange(dragCrop(d.start, d.handle, (e.clientX - d.x) / r.width, (e.clientY - d.y) / r.height));
  };
  const up = () => {
    drag.current = null;
  };

  return (
    <div className="flex justify-center">
      <div ref={box} className="relative inline-block max-w-full overflow-hidden rounded-[16px] select-none" onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        {/* eslint-disable-next-line @next/next/no-img-element -- local photo preview */}
        <img src={src} alt={label} draggable={false} className="block max-h-[40dvh] w-auto max-w-full" />
        <div
          role="group"
          aria-label={label}
          onPointerDown={down("move")}
          className="absolute touch-none cursor-move rounded-[6px] border-2 border-white shadow-[0_0_0_9999px_rgba(20,16,12,0.5)] outline outline-1 outline-terracotta"
          style={{ left: `${crop.x * 100}%`, top: `${crop.y * 100}%`, width: `${crop.w * 100}%`, height: `${crop.h * 100}%` }}
        >
          {HANDLES.map(({ h, cls }) => (
            <span
              key={h}
              onPointerDown={down(h)}
              className={`absolute grid size-6 touch-none place-items-center ${cls}`}
              aria-hidden
            >
              <span className={`block rounded-full bg-white shadow ring-2 ring-terracotta ${h.length === 2 ? "size-3.5" : "h-2 w-5"} ${h === "w" || h === "e" ? "rotate-90" : ""}`} />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
