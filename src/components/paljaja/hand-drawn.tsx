import type { ShareElement } from "@/lib/saju-share";
import {
  STROKE_DEFAULT,
  STROKE_SOFT,
  seededRandom,
  wobblyLine,
} from "@/components/paljaja/hand-drawn-path";

/**
 * 운명관측소 앱 디자인 시스템의 손그림 요소 — 웹(SVG) 이식판.
 *
 * 앱 원본(saju/mobile/lib/design/widgets):
 * - planet_painter.dart + wuxing_planet.dart → [WuxingPlanet] (행성 선화·표정·통통·반짝이)
 * - breathing_star.dart → [BreathingStar] (✦ 반짝이)
 * - grain_overlay.dart → [PaperTexture] (점-모눈 종이 + 종이 결)
 * - wobbly_divider.dart → [WobblyDivider]
 * 모두 시드 고정 난수로 그려 서버 렌더링 결과가 매번 같다(하이드레이션 불일치 없음).
 * 움직임은 CSS 애니메이션(design-system.css) — 클라이언트 JS 없음.
 */

const f = (n: number) => (Math.round(n * 100) / 100).toString();

/** 박스 한 변 대비 행성 반지름 (WuxingPlanetPainter.radiusRatio). */
const RADIUS_RATIO: Record<ShareElement, number> = {
  wood: 0.34,
  fire: 0.28,
  earth: 0.26,
  metal: 0.3,
  water: 0.22,
};

/** 오행 순서 — 앱 WuXing.index 와 같다(기본 시드 = index * 17 + 7). */
const ELEMENT_INDEX: Record<ShareElement, number> = {
  wood: 0,
  fire: 1,
  earth: 2,
  metal: 3,
  water: 4,
};

const GLYPH: Record<ShareElement, string> = {
  wood: "목",
  fire: "화",
  earth: "토",
  metal: "금",
  water: "수",
};

type FeatureKind = "dot" | "oval" | "dash";
/** 표면 무늬 — 위도/경도(라디안) 위치와 크기(반지름 대비). */
type Feature = [lat: number, lon: number, kind: FeatureKind, size: number];

const FEATURES: Record<ShareElement, Feature[]> = {
  wood: [
    [0.42, 0, "oval", 0.17],
    [-0.55, 2.2, "dash", 0.16],
    [0, 3.6, "dash", 0.14],
  ],
  fire: [
    [-0.2, -0.35, "dot", 0.085],
    [0.3, 0.25, "dot", 0.07],
    [0.1, 2.9, "dot", 0.06],
    [-0.45, 4.2, "dot", 0.05],
  ],
  earth: [
    [0.35, 0.2, "dash", 0.2],
    [-0.4, 3.1, "dash", 0.16],
  ],
  metal: [
    [-0.5, 0.4, "dash", 0.18],
    [0.48, 2.6, "dash", 0.2],
    [-0.3, 4.3, "dash", 0.14],
  ],
  water: [
    [-0.3, 0.25, "dot", 0.09],
    [0.25, 2.4, "dot", 0.07],
    [0, 4.4, "dot", 0.06],
  ],
};

const RING_TILT_DEG = (-0.22 * 180) / Math.PI;

/** 반짝이 자리 — 행성 둘레 고정 슬롯(박스 비율). */
const SPARKLE_SLOTS: Array<[number, number]> = [
  [0.75, 0.08],
  [0.06, 0.74],
  [0.82, 0.62],
  [0.12, 0.2],
];

/** 행성 본체 — 반지름을 흔든 40각형 (앱 _wobblyCircle). 중심 (0,0). */
function wobblyBody(r: number, wobble: number, rand: () => number): string {
  let d = "";
  for (let i = 0; i <= 40; i++) {
    const t = (i / 40) * Math.PI * 2;
    const rr = r + (rand() - 0.5) * 2 * wobble;
    d += `${i === 0 ? "M" : " L"}${f(Math.cos(t) * rr)} ${f(Math.sin(t) * rr)}`;
  }
  return `${d} Z`;
}

/** 줄무늬·구름 물결 (앱 _wave, 자전 0). */
function wave(
  r: number,
  k: number,
  rand: () => number,
  ratio: number,
  amp: number,
  freq: number,
): string {
  const y = r * ratio;
  const dx = Math.sqrt(Math.max(0, r * r - y * y)) * 0.88;
  let d = "";
  for (let i = 0; i <= 18; i++) {
    const u = i / 18;
    const x = -dx + 2 * dx * u;
    const yy = y + Math.sin(u * Math.PI * freq) * amp * k + (rand() - 0.5) * 0.8 * k;
    d += `${i === 0 ? "M" : " L"}${f(x)} ${f(yy)}`;
  }
  return d;
}

/**
 * 오행 행성 선화 — 앱 WuxingPlanet 과 같은 그림.
 * 목성(띠 2개·대적점) · 화성(크레이터 점) · 토성(기울어진 고리) · 금성(구름 물결) · 수성(작은 점).
 *
 * [face] 면 "내 별" 표정(눈·입, 가끔 깜빡임), [bouncy] 면 말랑하게 통통 튄다(바닥 그림자 포함).
 */
export function WuxingPlanet({
  element,
  color,
  size = 140,
  face = false,
  bouncy = false,
  sparkles = 2,
  seed,
  faceColor = "var(--saju-stroke)",
  starCoreColor = "var(--saju-ink)",
}: {
  element: ShareElement;
  color: string;
  size?: number;
  face?: boolean;
  bouncy?: boolean;
  sparkles?: number;
  seed?: number;
  faceColor?: string;
  starCoreColor?: string;
}) {
  const rand = seededRandom(seed ?? ELEMENT_INDEX[element] * 17 + 7);
  const k = size / 140;
  const c = size / 2;
  const r = RADIUS_RATIO[element] * size;
  const strokeWidth = STROKE_DEFAULT * Math.min(1.3, Math.max(1, k * 0.9));
  const wobble = (element === "wood" ? 2 : element === "metal" ? 1.2 : 1.6) * k;
  const body = wobblyBody(r, wobble, rand);
  const maskId = `saju-ring-mask-${element}-${size}`;

  const waves =
    element === "wood"
      ? [wave(r, k, rand, -0.2, 1.4, 3), wave(r, k, rand, 0.2, 1.4, 3)]
      : element === "metal"
        ? [wave(r, k, rand, -0.05, 2.8, 2)]
        : [];

  const features = FEATURES[element].flatMap(([lat, lon, kind, fs], i) => {
    const cosA = Math.cos(lon);
    if (cosA <= 0.05) return []; // 뒷면
    const x = r * Math.cos(lat) * Math.sin(lon) * 0.92;
    const y = r * Math.sin(lat) * 0.92;
    const s = fs * r;
    // 표정이 있으면 눈·입 자리와 겹치는 무늬는 그리지 않는다.
    if (face && Math.abs(x) < r * 0.45 && y > -r * 0.25 && y < r * 0.4) return [];
    const opacity = Math.min(1, cosA * 3);
    if (kind === "dot") {
      return [
        <ellipse
          key={i}
          cx={f(x)}
          cy={f(y)}
          rx={f(Math.max(1.2, s * cosA * 2) / 2)}
          ry={f(s)}
          fill={color}
          fillOpacity={opacity}
        />,
      ];
    }
    if (kind === "oval") {
      return [
        <ellipse
          key={i}
          cx={f(x)}
          cy={f(y)}
          rx={f(Math.max(1.2, s * 3 * cosA) / 2)}
          ry={f(s * 0.8)}
          fill="none"
          stroke={color}
          strokeOpacity={opacity}
          strokeWidth={strokeWidth}
        />,
      ];
    }
    return [
      <path
        key={i}
        d={`M${f(x - s * cosA)} ${f(y)} Q${f(x)} ${f(y - s * 0.25)} ${f(x + s * cosA)} ${f(y)}`}
        fill="none"
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />,
    ];
  });

  // 토성 고리 — 뒤쪽 절반은 본체 바깥에서만 보이고, 앞쪽 절반은 본체 위에 그린다.
  const ringA = r * 1.6;
  const ringB = r * 0.475;
  const ringBack = `M${f(-ringA)} 0 A${f(ringA)} ${f(ringB)} 0 0 1 ${f(ringA)} 0`;
  const ringFront = `M${f(ringA)} 0 A${f(ringA)} ${f(ringB)} 0 0 1 ${f(-ringA)} 0`;

  // 표정 — 눈 두 개 + 웃는 입(원호 0.18π ~ 0.82π).
  const eyeR = Math.max(0.9, r * 0.065);
  const faceLine = Math.max(1, 1.6 * k);
  const mouthR = r * 0.17;
  const a0 = Math.PI * 0.18;
  const a1 = Math.PI * 0.82;
  const mouth = `M${f(Math.cos(a0) * mouthR)} ${f(r * 0.1 + Math.sin(a0) * mouthR)} A${f(mouthR)} ${f(
    mouthR,
  )} 0 0 1 ${f(Math.cos(a1) * mouthR)} ${f(r * 0.1 + Math.sin(a1) * mouthR)}`;

  const planet = (
    <g>
      {element === "earth" ? (
        <>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={-size}
            y={-size}
            width={size * 2}
            height={size * 2}
          >
            <rect x={-size} y={-size} width={size * 2} height={size * 2} fill="white" />
            <path d={body} fill="black" />
          </mask>
          <g mask={`url(#${maskId})`}>
            <path
              d={ringBack}
              transform={`rotate(${f(RING_TILT_DEG)})`}
              fill="none"
              stroke={color}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
            />
          </g>
        </>
      ) : null}
      <path d={body} fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round" />
      {waves.map((d, i) => (
        <path
          key={`w${i}`}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
      {features}
      {face ? (
        <g>
          <g className="saju-blink">
            <circle cx={f(-r * 0.28)} cy={f(-r * 0.06)} r={f(eyeR)} fill={faceColor} />
            <circle cx={f(r * 0.28)} cy={f(-r * 0.06)} r={f(eyeR)} fill={faceColor} />
          </g>
          <path d={mouth} fill="none" stroke={faceColor} strokeWidth={faceLine} strokeLinecap="round" />
        </g>
      ) : null}
      {element === "earth" ? (
        <path
          d={ringFront}
          transform={`rotate(${f(RING_TILT_DEG)})`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
      ) : null}
    </g>
  );

  const box = size * 0.16;
  return (
    <span
      className="relative inline-block shrink-0"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox={`${-c} ${-c} ${size} ${size}`}
        width={size}
        height={size}
        className="block overflow-visible"
      >
        {bouncy ? (
          <>
            {/* 바닥 그림자 — 뜰수록 작아진다 */}
            <ellipse
              className="saju-bounce-shadow"
              style={{ transformOrigin: `0px ${f(r + 2)}px` }}
              cx={0}
              cy={f(r + 2)}
              rx={f(r * 0.75)}
              ry={f(size * 0.02)}
              fill="none"
              stroke="var(--saju-stroke)"
              strokeOpacity={0.22}
              strokeWidth={1}
            />
            <g
              className="saju-bounce"
              style={
                {
                  transformOrigin: `0px ${f(r)}px`,
                  "--saju-lift": `${f(size * 0.16)}px`,
                } as React.CSSProperties
              }
            >
              {planet}
            </g>
          </>
        ) : (
          planet
        )}
      </svg>
      {SPARKLE_SLOTS.slice(0, Math.max(0, Math.min(sparkles, SPARKLE_SLOTS.length))).map(
        ([sx, sy], i) => (
          <BreathingStar
            key={i}
            size={box}
            color={color}
            coreColor={starCoreColor}
            delay={0.22 + i * 0.36}
            className="absolute"
            style={{ left: sx * size - box / 2, top: sy * size - box / 2 }}
          />
        ),
      )}
    </span>
  );
}

/** 행성 대신 보여 주는 오행 글자(앱에서 행성을 탭하면 뒤집혀 나오는 면). */
export function WuxingGlyph({
  element,
  color,
  size,
}: {
  element: ShareElement;
  color: string;
  size: number;
}) {
  return (
    <span
      className="saju-hand inline-flex items-center justify-center"
      style={{ width: size, height: size, fontSize: size * 0.55, color }}
      aria-hidden="true"
    >
      {GLYPH[element]}
    </span>
  );
}

/**
 * ✦ 반짝이 — 앱 BreathingStar. 2.5초마다 옅어졌다(0.3) 또렷해지며(1.0) 커졌다 작아진다.
 * 가운데에 작은 먹빛 점이 박힌다.
 */
export function BreathingStar({
  size = 16,
  color = "var(--saju-metal-soft)",
  coreColor = "var(--saju-ink)",
  delay = 0,
  className = "",
  style,
}: {
  size?: number;
  color?: string;
  coreColor?: string;
  /** 초 */
  delay?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  const w = 24;
  const cx = 12;
  const cy = 12;
  const d =
    `M${cx} 0` +
    ` Q${f(cx + w * 0.08)} ${f(cy * 0.95)} ${w} ${cy}` +
    ` Q${f(cx + w * 0.05)} ${f(cy * 1.05)} ${cx} ${w}` +
    ` Q${f(cx - w * 0.08)} ${f(cy * 1.05)} 0 ${cy}` +
    ` Q${f(cx - w * 0.05)} ${f(cy * 0.95)} ${cx} 0 Z`;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      aria-hidden="true"
      className={`saju-twinkle ${className}`}
      style={{ animationDelay: `${delay}s`, ...style }}
    >
      <path d={d} fill={color} />
      <circle cx={cx} cy={cy} r={f(w * 0.07)} fill={coreColor} />
    </svg>
  );
}

/** 손으로 그은 구분선 — 앱 WobblyDivider(보더 색 1.5px). 폭에 맞춰 늘어나되 선 굵기는 유지. */
export function WobblyDivider({ seed = 42 }: { seed?: number }) {
  const d = wobblyLine({ x0: 1, x1: 399, y: 4, seed });
  return (
    <svg
      viewBox="0 0 400 8"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="block h-2 w-full overflow-visible"
    >
      <path
        d={d}
        fill="none"
        stroke="var(--saju-border)"
        strokeWidth={STROKE_SOFT}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * 종이 결 — 앱 GrainOverlay 라이트판. 점-모눈(22px, 토 색 13%)은 `.saju-share` 배경에 깔고,
 * 여기서는 그 위에 아주 옅은 종이 결만 얹는다.
 */
export function PaperTexture() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.05] mix-blend-multiply"
    >
      <filter id="saju-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves="2" seed="17" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#saju-grain)" />
    </svg>
  );
}
