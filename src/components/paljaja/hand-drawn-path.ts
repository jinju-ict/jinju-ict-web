/**
 * 운명관측소 손그림 경로 — 앱 `saju/mobile/lib/design/widgets/hand_drawn_path.dart` 이식판.
 *
 * 직선·모서리를 일정 간격으로 짚고 점마다 ±wobble 만큼 흔든 뒤 2차 베지어로 이어
 * "펜으로 그린" 비대칭 경로를 만든다. 시드가 같으면 항상 같은 흔들림(서버·브라우저 동일).
 * 수치는 앱 토큰(AppStroke)과 같다: 선 2px, 흔들림 ±2.5px, 샘플 간격 14px.
 */

/** AppStroke.widthDefault */
export const STROKE_DEFAULT = 2;
/** AppStroke.widthSoft */
export const STROKE_SOFT = 1.5;
/** AppStroke.wobbleAmplitude */
export const WOBBLE = 2.5;
/** AppStroke.defaultWobbleSeed */
export const DEFAULT_SEED = 42;

/** 시드 고정 난수 (mulberry32) — 0 이상 1 미만. */
export function seededRandom(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Pt = [number, number];

const fmt = (n: number) => (Math.round(n * 100) / 100).toString();

/** 점들을 앱과 같은 방식(점마다 2차 베지어 + 중점)으로 잇는다. */
function smoothThrough(samples: Pt[], close: boolean): string {
  if (samples.length < 2) return "";
  let d = `M${fmt(samples[0][0])} ${fmt(samples[0][1])}`;
  for (let i = 1; i < samples.length - 1; i++) {
    const [x0, y0] = samples[i];
    const [x1, y1] = samples[i + 1];
    d += ` Q${fmt(x0)} ${fmt(y0)} ${fmt((x0 + x1) / 2)} ${fmt((y0 + y1) / 2)}`;
  }
  const last = samples[samples.length - 1];
  d += ` L${fmt(last[0])} ${fmt(last[1])}`;
  return close ? `${d} Z` : d;
}

function quad(p0: Pt, c: Pt, p1: Pt, t: number): Pt {
  const u = 1 - t;
  return [
    u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0],
    u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1],
  ];
}

/**
 * 모서리가 둥근 비대칭 사각형 (AsymmetricContainer 테두리).
 * 모서리 곡률을 ±15% 씩 다르게 하고, 둘레를 [step]px 마다 짚어 흔든다.
 */
export function roundedAsymmetricRect({
  x,
  y,
  width,
  height,
  radius,
  seed = DEFAULT_SEED,
  wobble = WOBBLE,
  step = 14,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  radius: number;
  seed?: number;
  wobble?: number;
  step?: number;
}): string {
  const rand = seededRandom(seed);
  const maxR = Math.max(0, Math.min(width, height) / 2);
  const corner = () => Math.min(maxR, radius * (0.85 + rand() * 0.3));
  const rTL = corner();
  const rTR = corner();
  const rBR = corner();
  const rBL = corner();
  const l = x;
  const t = y;
  const r = x + width;
  const b = y + height;

  // 기준 둥근 사각형을 촘촘한 꺾은선으로 펼친다.
  const dense: Pt[] = [];
  const line = (from: Pt, to: Pt) => {
    dense.push(from, to);
  };
  const arc = (p0: Pt, c: Pt, p1: Pt) => {
    for (let i = 0; i <= 10; i++) dense.push(quad(p0, c, p1, i / 10));
  };
  line([l + rTL, t], [r - rTR, t]);
  arc([r - rTR, t], [r, t], [r, t + rTR]);
  line([r, t + rTR], [r, b - rBR]);
  arc([r, b - rBR], [r, b], [r - rBR, b]);
  line([r - rBR, b], [l + rBL, b]);
  arc([l + rBL, b], [l, b], [l, b - rBL]);
  line([l, b - rBL], [l, t + rTL]);
  arc([l, t + rTL], [l, t], [l + rTL, t]);

  // 둘레를 일정 간격으로 짚고 흔든다.
  const samples: Pt[] = [];
  let carry = 0;
  for (let i = 0; i < dense.length - 1; i++) {
    const [ax, ay] = dense[i];
    const [bx, by] = dense[i + 1];
    const seg = Math.hypot(bx - ax, by - ay);
    if (seg === 0) continue;
    let d = carry;
    while (d <= seg) {
      const k = d / seg;
      samples.push([
        ax + (bx - ax) * k + (rand() - 0.5) * 2 * wobble,
        ay + (by - ay) * k + (rand() - 0.5) * 2 * wobble,
      ]);
      d += step;
    }
    carry = d - seg;
  }
  return smoothThrough(samples, true);
}

/** 흔들리는 가로선 (WobblyDivider). */
export function wobblyLine({
  x0,
  x1,
  y,
  seed = DEFAULT_SEED,
  wobble = WOBBLE,
  step = 12,
}: {
  x0: number;
  x1: number;
  y: number;
  seed?: number;
  wobble?: number;
  step?: number;
}): string {
  const rand = seededRandom(seed);
  const samples: Pt[] = [[x0, y]];
  for (let x = x0 + step; x < x1; x += step) {
    samples.push([x + (rand() - 0.5) * 2 * wobble, y + (rand() - 0.5) * 2 * wobble]);
  }
  samples.push([x1, y]);
  return smoothThrough(samples, false);
}
