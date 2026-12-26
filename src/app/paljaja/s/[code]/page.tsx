import type { Metadata } from "next";
import { Gaegu, Gowun_Dodum, Roboto_Mono } from "next/font/google";
import { headers } from "next/headers";
import "@/components/paljaja/design-system.css";
import { HandDrawnButton } from "@/components/paljaja/hand-drawn-button";
import { HandDrawnFrame } from "@/components/paljaja/hand-drawn-frame";
import {
  BreathingStar,
  PaperTexture,
  WobblyDivider,
  WuxingPlanet,
} from "@/components/paljaja/hand-drawn";
import {
  IOS_SUPPORT_URL,
  ELEMENT_META,
  ELEMENT_ORDER,
  SHARE_APP_NAME,
  SHARED_READING_SECTIONS,
  fetchSharedSaju,
  fetchStoreUrl,
  shareHeadline,
  type ShareSummary,
  type SharedReading,
} from "@/lib/saju-share";

/**
 * 운명관측소 — 공유받은 사주 요약 페이지. 주소: {SITE_URL}/paljaja/s/{code}
 *
 * 앱에서 "공유하기" 로 발급된 링크를 받은 사람이 설치·로그인 없이 여는 화면.
 * 요약 링크는 행성·대표 한 줄·오행 분포를, 전체 링크는 다섯 편의 풀이를 함께 보여준다.
 * 닫혔거나 없는 링크는 구분 없이 같은 안내를 보여준다.
 *
 * 화면은 앱(saju/mobile)의 디자인 시스템과 '관찰 결과'(행성 공개) 화면 구성을 그대로 따른다 —
 * 점-모눈 아이보리 종이, 펜으로 그린 비대칭 프레임·버튼(AsymmetricContainer/Button), 표정 있는
 * 통통 행성과 반짝이, 다섯 행성 × 개수의 에너지 분포, 개구체·고운돋움·Roboto Mono.
 * 토큰·움직임은 `components/paljaja/design-system.css`(앱 값 그대로), 손그림 부품은
 * `components/paljaja/hand-drawn*`. 루트의 `.saju-share` 마커가 회사 헤더(로고)·푸터를 숨긴다.
 *
 * 문구는 기획 확정본(2026-11-25 백승주 님 회신 — 스토어 문구 문서 ⑤ '공유 웹' 표)을 따른다.
 *
 * 매 요청 렌더링(열람 기록 + 닫힌 링크 즉시 반영) — 캐시하지 않는다.
 */
export const dynamic = "force-dynamic";

// 앱 AppTypography 와 같은 서체 — 이 라우트에서만 로드된다.
const gaegu = Gaegu({
  variable: "--font-gaegu",
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});
const gowunDodum = Gowun_Dodum({
  variable: "--font-gowun-dodum",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});
const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
  display: "swap",
});

interface PageProps {
  params: Promise<{ code: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { code } = await params;
  // 메타데이터 조회는 열람으로 기록하지 않는다.
  const shared = await fetchSharedSaju(code, { record: false });
  const title = shared
    ? `${SHARE_APP_NAME} — ${shareHeadline(shared.summary)}`
    : `${SHARE_APP_NAME} — 공유된 별 이야기`;
  const description = shared
    ? `${ELEMENT_META[shared.summary.element].planet}에서 온 사람의 별 이야기를 확인해 보세요.`
    : "더 이상 볼 수 없는 공유입니다.";
  return {
    title: { absolute: title },
    description,
    // 개인 사주 요약 — 검색 엔진에 색인하지 않는다.
    robots: { index: false, follow: false },
    openGraph: { type: "website", siteName: SHARE_APP_NAME, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

function Shell({ children, tag = true }: { children: React.ReactNode; tag?: boolean }) {
  return (
    <div
      className={`saju-share ${gaegu.variable} ${gowunDodum.variable} ${robotoMono.variable} relative min-h-dvh overflow-hidden`}
    >
      <PaperTexture />
      <div className="relative mx-auto flex min-h-dvh max-w-[440px] flex-col px-7 pb-10 pt-9">
        <div className="flex items-center justify-between">
          <p className="saju-tag">{tag ? "[관찰 결과]" : ""}</p>
          <p className="saju-mono text-[11px] tracking-[0.3em] text-[var(--saju-ink-muted)]">
            {SHARE_APP_NAME}
          </p>
        </div>
        {children}
        <footer className="mt-auto pt-12 text-center text-xs text-[var(--saju-ink-muted)]">
          <span>진주 정보통신</span>
          <span className="mx-2">·</span>
          <a href="/paljaja/privacy" className="underline underline-offset-2">
            개인정보처리방침
          </a>
        </footer>
      </div>
    </div>
  );
}

function StoreButton({ href }: { href: string }) {
  return (
    <HandDrawnButton href={href} external seed={77}>
      <span>{href === IOS_SUPPORT_URL ? "iPhone 이용 안내" : "내 별도 알아보기"}</span>
      <span aria-hidden="true" className="text-[var(--saju-accent)]">
        ›
      </span>
    </HandDrawnButton>
  );
}

function ClosedShare({ storeUrl }: { storeUrl: string }) {
  return (
    <Shell tag={false}>
      <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <WuxingPlanet element="metal" color="var(--saju-border)" size={132} sparkles={0} />
        <h1 className="saju-hand mt-8 break-keep text-[34px] text-[var(--saju-ink)]">
          더 이상 볼 수 없는 공유입니다
        </h1>
        <p className="mt-4 break-keep text-balance text-[15px] leading-7 text-[var(--saju-ink-dim)]">
          링크가 닫혔거나 주소가 올바르지 않아요. 앱에서 나의 별 이야기를 직접
          확인해 보세요.
        </p>
        <div className="mt-10 w-full">
          <StoreButton href={storeUrl} />
        </div>
      </div>
    </Shell>
  );
}

/** 나의 에너지 분포 — 앱 '관찰 결과'와 같이 다섯 행성 × 개수(0 이면 흐리게). */
function EnergyPlanets({ summary }: { summary: ShareSummary }) {
  return (
    <ul
      className="flex flex-wrap justify-around gap-x-2 gap-y-[14px] px-2 py-5"
      aria-label="나의 에너지 분포"
    >
      {ELEMENT_ORDER.map((el) => {
        const meta = ELEMENT_META[el];
        const count = summary.wuxing[meta.key] ?? 0;
        return (
          <li key={el} className="flex w-[78px] flex-col items-center">
            <span style={{ opacity: count === 0 ? 0.35 : 1 }}>
              <WuxingPlanet element={el} color={meta.color} size={78} sparkles={1} />
            </span>
            <span className="saju-mono mt-1 text-[11px] text-[var(--saju-ink)]">
              <span className="sr-only">{meta.planet} </span>× {count}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

function FullReading({ reading }: { reading: SharedReading }) {
  return (
    <section className="mt-9" aria-labelledby="full-reading-title">
      <h2 id="full-reading-title" className="saju-hand text-[30px] leading-tight text-[var(--saju-ink)]">
        이 별의 전체 풀이
      </h2>
      <nav aria-label="풀이 목차" className="mt-3 flex flex-wrap gap-2">
        {SHARED_READING_SECTIONS.map(([key, label]) => (
          <a
            key={key}
            href={`#reading-${key}`}
            className="inline-flex min-h-11 items-center rounded-lg border border-[var(--saju-border)] bg-[var(--saju-surface)] px-3 text-[14px] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="mt-4 grid gap-4">
        {SHARED_READING_SECTIONS.map(([key, label], index) => {
          const { headline, body, deeper, action } = reading.sections[key];
          const id = `reading-${key}`;
          return (
            <HandDrawnFrame key={key} seed={140 + index} estimate={{ width: 356, height: 350 }}>
              <section aria-labelledby={id} className="px-4 py-5 sm:px-6">
                <h3 id={id} className="saju-hand scroll-mt-5 text-[27px] leading-tight text-[var(--saju-ink)]">
                  {label}
                </h3>
                {headline ? (
                  <p className="saju-hand mt-1 break-keep text-[22px] leading-snug">{headline}</p>
                ) : null}
                <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-7">{body}</p>
                {deeper ? (
                  <p className="mt-3 whitespace-pre-line break-words text-[15px] leading-7 text-[var(--saju-ink-dim)]">
                    {deeper}
                  </p>
                ) : null}
                {key === "charm_method" && reading.charmChips.length > 0 ? (
                  <ul className="mt-3 flex flex-wrap gap-2 text-[14px]">
                    {reading.charmChips.map((chip, chipIndex) => (
                      <li key={`${chipIndex}-${chip}`} className="rounded-lg border border-[var(--saju-border)] px-2 py-1">
                        {chip}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {action ? (
                  <p className="mt-4 border-l-2 border-[var(--saju-accent)] pl-3 text-[14px] leading-6">
                    <strong className="mr-2">한 걸음</strong>{action}
                  </p>
                ) : null}
              </section>
            </HandDrawnFrame>
          );
        })}
      </div>
      {reading.closing ? (
        <p className="saju-hand mt-6 text-center text-[23px] leading-snug">{reading.closing}</p>
      ) : null}
    </section>
  );
}

export default async function SharedSajuPage({ params }: PageProps) {
  const { code } = await params;
  const userAgent = (await headers()).get("user-agent");
  const shared = await fetchSharedSaju(code, { record: true, userAgent, includeReading: true });

  const ios = /iPhone|iPad|iPod|Macintosh.*Mobile/i.test(userAgent ?? "");
  const storeUrl = ios || !shared ? await fetchStoreUrl(ios) : shared.storeUrl;
  if (!shared) return <ClosedShare storeUrl={storeUrl} />;

  const { summary, reading } = shared;
  const meta = ELEMENT_META[summary.element];

  return (
    <Shell>
      {/* 행성 공개 — 표정 있는 통통 행성 + 반짝이 (앱 '관찰 결과' 상단) */}
      <div className="mt-7 flex justify-center">
        <WuxingPlanet element={summary.element} color={meta.color} size={150} face bouncy />
      </div>
      <h1 className="saju-hand mt-3 break-keep text-center text-[36px] leading-tight text-[var(--saju-ink)]">
        <span style={{ color: meta.color }}>{meta.planet}</span>{reading ? "의 별" : "에서 온 사람"}
      </h1>
      {/* 대표 한 줄이 없으면 아래 인용이 이 문구로 대신 채워지므로 겹쳐 보이지 않게 뺀다. */}
      {summary.headline?.trim() ? (
        <p className="mt-1 text-center text-[14px] text-[var(--saju-ink-dim)]">{meta.keyword}</p>
      ) : null}

      {/* 대표 한 줄 + 키워드 */}
      <HandDrawnFrame className="mt-9" seed={67} estimate={{ width: 356, height: 190 }}>
        <div className="px-6 pb-6 pt-7 text-center">
          <p className="saju-hand break-keep text-balance text-[28px] text-[var(--saju-ink)]">
            “{shareHeadline(summary)}”
          </p>
          {summary.keywords.length > 0 ? (
            <ul className="mt-5 flex flex-wrap justify-center gap-2">
              {summary.keywords.map((keyword, i) => (
                <li key={keyword}>
                  <HandDrawnFrame
                    seed={90 + i}
                    radius={12}
                    shadow={false}
                    strokeWidth={1.5}
                    stroke={meta.color}
                    fill={`color-mix(in srgb, ${meta.color} var(--saju-chip-fill-mix), var(--saju-surface))`}
                    estimate={{ width: 110, height: 34 }}
                  >
                    <span className="block px-3.5 py-1.5 text-[14px] text-[var(--saju-ink)]">
                      #{keyword}
                    </span>
                  </HandDrawnFrame>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </HandDrawnFrame>

      {reading ? <FullReading reading={reading} /> : null}

      {/* 나의 에너지 분포 */}
      <section className="mt-9">
        <h2 className="saju-hand text-[24px] text-[var(--saju-ink)]">나의 에너지 분포</h2>
        <p className="mt-1 text-[13px] text-[var(--saju-ink-dim)]">
          숫자가 클수록 그 행성의 에너지를 많이 타고났어요.
        </p>
        <HandDrawnFrame className="mt-3.5" seed={71} estimate={{ width: 356, height: 250 }}>
          <EnergyPlanets summary={summary} />
        </HandDrawnFrame>
      </section>

      <div className="mt-10">
        <WobblyDivider seed={23} />
      </div>

      {/* 앱으로 */}
      <section className="relative mt-9 text-center">
        <BreathingStar size={16} className="absolute -top-2 left-2" delay={0.3} />
        <BreathingStar size={12} className="absolute right-4 top-6" delay={1.1} />
        <p className="saju-hand text-[34px] text-[var(--saju-ink)]">당신은, 어떤 별인가요?</p>
        <p className="mt-3 break-keep text-balance text-[16px] leading-7 text-[var(--saju-ink-dim)]">
          생년월일만 넣으면 나의 행성과 별 지도를 볼 수 있어요.
        </p>
        <div className="mt-7">
          <StoreButton href={storeUrl} />
        </div>
      </section>
    </Shell>
  );
}
