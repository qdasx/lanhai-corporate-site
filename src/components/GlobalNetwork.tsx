"use client";

import { useEffect, useRef, useState } from "react";
import mapData from "@/data/mapdata.json";

interface Pin {
  x: number;
  y: number;
  name: string;
}

const { width: MAP_W, height: MAP_H, origin, cities } = mapData as {
  width: number;
  height: number;
  origin: Pin;
  cities: Pin[];
};

interface Arc {
  from: Pin;
  to: Pin;
  cx: number;
  cy: number;
  len: number;
  duration: number;
  phase: number;
}

function buildArcs(): Arc[] {
  return cities.map((to, i) => {
    const mx = (origin.x + to.x) / 2;
    const my = (origin.y + to.y) / 2;
    const dx = to.x - origin.x;
    const dy = to.y - origin.y;
    const dist = Math.hypot(dx, dy);
    const normalX = -dy / (dist || 1);
    const normalY = dx / (dist || 1);
    const bow = dist * 0.22 + 6;
    return {
      from: origin,
      to,
      cx: mx + normalX * bow,
      cy: my + normalY * bow,
      len: dist,
      duration: 5.5 + (i % 5) * 1.1,
      phase: (i / cities.length) * Math.PI * 2,
    };
  });
}

const WORLD_PIN: Pin = { x: origin.x, y: origin.y, name: "Shanghai" };

export function GlobalNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{ scale: number; x: number; y: number }>({
    scale: 1,
    x: 0,
    y: 0,
  });

  useEffect(() => {
    const mapEl = mapRef.current;
    const canvas = canvasRef.current;
    if (!mapEl || !canvas) return;

    let raf = 0;
    let reduced = false;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced = mq.matches;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const measure = () => {
      const rect = canvas.getBoundingClientRect();
      const arcList = buildArcs();
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const scale = Math.max(rect.width / MAP_W, rect.height / MAP_H);
      const dispW = MAP_W * scale;
      const dispH = MAP_H * scale;
      setStyle({
        scale,
        x: (rect.width - dispW) / 2,
        y: (rect.height - dispH) / 2,
      });

      const px = (p: Pin) => ({
        x: p.x * scale + (rect.width - dispW) / 2,
        y: p.y * scale + (rect.height - dispH) / 2,
      });

      const animate = (t: number) => {
        const time = t / 1000;
        ctx.clearRect(0, 0, rect.width, rect.height);

        const originPx = px(WORLD_PIN);

        for (const arc of arcList) {
          const to = px(arc.to);
          const cxp = arc.cx * scale + (rect.width - dispW) / 2;
          const cyp = arc.cy * scale + (rect.height - dispH) / 2;

          ctx.beginPath();
          ctx.moveTo(originPx.x, originPx.y);
          ctx.quadraticCurveTo(cxp, cyp, to.x, to.y);
          ctx.strokeStyle = "rgba(180, 154, 114, 0.14)";
          ctx.lineWidth = 1;
          ctx.stroke();

          if (!reduced) {
            const cycle = (time / arc.duration + arc.phase / (Math.PI * 2)) % 1;
            const eased =
              cycle < 0.5
                ? 4 * cycle ** 3
                : 1 - Math.pow(-2 * cycle + 2, 3) / 2;

            const bx =
              (1 - eased) ** 2 * originPx.x +
              2 * (1 - eased) * eased * cxp +
              eased ** 2 * to.x;
            const by =
              (1 - eased) ** 2 * originPx.y +
              2 * (1 - eased) * eased * cyp +
              eased ** 2 * to.y;

            ctx.beginPath();
            ctx.arc(bx, by, 1.6, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(243, 240, 233, 0.85)";
            ctx.fill();
          }
        }

        ctx.beginPath();
        ctx.arc(originPx.x, originPx.y, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = "#B49A72";
        ctx.fill();

        if (!reduced) {
          const pulse = (time * 0.5) % 1;
          ctx.beginPath();
          ctx.arc(originPx.x, originPx.y, 3 + pulse * 22, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(180, 154, 114, ${0.28 * (1 - pulse)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        raf = requestAnimationFrame(animate);
      };

      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(animate);
    };

    measure();

    const onResize = () => {
      cancelAnimationFrame(raf);
      measure();
    };
    window.addEventListener("resize", onResize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          cancelAnimationFrame(raf);
          measure();
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "200px" },
    );
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div
        ref={mapRef}
        className="absolute will-change-transform"
        style={{
          width: MAP_W * style.scale,
          height: MAP_H * style.scale,
          left: style.x,
          top: style.y,
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/map.svg"
          alt=""
          width={MAP_W}
          height={MAP_H}
          className="h-full w-full opacity-45"
          style={{ color: "#6F6B62" }}
          draggable={false}
        />
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}