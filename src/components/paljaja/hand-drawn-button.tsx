import { HandDrawnFrame } from "@/components/paljaja/hand-drawn-frame";

/**
 * 손그림 버튼 — 앱 `AsymmetricButton` 이식판(링크).
 * 같은 비대칭 프레임(모서리 radiusM 20) + 손글씨 라벨, 누르면 0.97 로 살짝 줄어든다.
 * 기본 색은 앱 '여정 시작하기'와 같다: 금 색 22% 채움 + 금 색 테두리.
 */
export function HandDrawnButton({
  href,
  children,
  seed = 77,
  fill = "var(--saju-button-fill)",
  stroke = "var(--saju-button-stroke)",
  external = false,
}: {
  href: string;
  children: React.ReactNode;
  seed?: number;
  fill?: string;
  stroke?: string;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="saju-press block w-full"
    >
      <HandDrawnFrame
        seed={seed}
        radius={20}
        fill={fill}
        stroke={stroke}
        shadow={false}
        estimate={{ width: 356, height: 60 }}
      >
        <span className="saju-hand flex min-h-[60px] items-center justify-center gap-2 px-7 py-3.5 text-center text-[22px] text-[var(--saju-button-label)]">
          {children}
        </span>
      </HandDrawnFrame>
    </a>
  );
}
