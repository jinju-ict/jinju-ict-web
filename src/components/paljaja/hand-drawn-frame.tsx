"use client";

import { useLayoutEffect, useRef, useState } from "react";
import {
  STROKE_DEFAULT,
  WOBBLE,
  DEFAULT_SEED,
  roundedAsymmetricRect,
} from "@/components/paljaja/hand-drawn-path";

/**
 * 손그림 비대칭 프레임 — 앱 `AsymmetricContainer` 이식판.
 *
 * 펜으로 그린 2px 잉크 테두리(모서리마다 다른 곡률 + 흔들림) + 흰 종이 채움 + 종이 그림자.
 * 테두리 경로는 실제 크기를 재서 그린다(늘려 그리면 모서리가 찌그러진다). 재기 전(서버 렌더링·
 * 첫 페인트)에는 [estimate] 크기로 그린 경로를 늘려 보여 깜빡임 없이 이어진다.
 */
export function HandDrawnFrame({
  children,
  className = "",
  seed = DEFAULT_SEED,
  radius = 28,
  fill = "var(--saju-surface)",
  stroke = "var(--saju-stroke)",
  strokeWidth = STROKE_DEFAULT,
  shadow = true,
  estimate = { width: 356, height: 200 },
}: {
  children: React.ReactNode;
  className?: string;
  seed?: number;
  /** AppSpacing.radiusL(28) · radiusM(20) · radiusS(12) */
  radius?: number;
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  /** 라이트 테마 종이 그림자 — 채움이 불투명할 때만 켠다. */
  shadow?: boolean;
  estimate?: { width: number; height: number };
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const { width, height } = el.getBoundingClientRect();
      setSize((prev) =>
        prev && Math.abs(prev.width - width) < 0.5 && Math.abs(prev.height - height) < 0.5
          ? prev
          : { width, height },
      );
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const box = size ?? estimate;
  const inset = strokeWidth + WOBBLE;
  const d = roundedAsymmetricRect({
    x: inset,
    y: inset,
    width: Math.max(0, box.width - inset * 2),
    height: Math.max(0, box.height - inset * 2),
    radius,
    seed,
  });

  return (
    <div ref={ref} className={`relative ${className}`}>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
        viewBox={`0 0 ${box.width} ${box.height}`}
        preserveAspectRatio="none"
      >
        <path
          d={d}
          fill={fill}
          style={shadow ? { filter: "drop-shadow(0 3px 7px rgb(17 17 13 / 0.12))" } : undefined}
        />
        <path
          d={d}
          fill="none"
          stroke={stroke}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <div className="relative">{children}</div>
    </div>
  );
}
