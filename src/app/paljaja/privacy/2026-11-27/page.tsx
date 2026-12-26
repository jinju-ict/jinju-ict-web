import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDoc,
  LegalTd,
  LegalTh,
} from "@/components/legal/legal-doc";
import { SITE_URL } from "@/lib/site";

/**
 * 운명관측소 — 개인정보처리방침.
 *
 * 구글 플레이 콘솔 등록 URL: {SITE_URL}/paljaja/privacy
 * ⚠️ 경로(/paljaja/privacy)는 Play Console 에 등록되어 있으므로 변경 금지.
 *    (앱 이름이 팔자상담소 → 운명관측소 로 바뀌었어도 URL 은 그대로 유지)
 *
 * 현행본: 2026-11-27 공고·시행 (신년 업데이트 개정).
 *   - 대표님 결정(2026-11-27): 7일 사전 공고 대신 당일 게시·시행하고 같은 날 앱 1.1.0+14 출시.
 *   - 원문: saju 저장소 docs/legal/2026-11-개인정보처리방침-개정안.md (근거 -변경대조표.md, 공고 -공고문.md).
 *     본문 맨 위 '개정 안내' 상자가 공고문과 같은 내용이다.
 *   - 결제(별가루·Google Play 인앱 결제) 항목 포함 — 대표님 결정 2026-11-26.
 *
 * 제6조 국외 이전 표의 연락처·보유 기간·실행 지역 근거 (2026-11-27 공식 문서 확인):
 *   - Anthropic 보관: "automatically delete inputs and outputs on our backend within 30 days of receipt or
 *     generation", 이용정책 위반으로 자동 분류되면 입력·출력 최대 2년, 법령 준수 예외 —
 *     https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data (2026-07-01 판).
 *     운영 모델 claude-haiku-5-5(saju app/config/settings.py 기본값)는 30일 보관이 필수인 Covered Models
 *     (Fable·Mythos 계열)가 아니다 — https://platform.claude.com/docs/en/manage-claude/api-and-data-retention
 *   - Anthropic 학습: "Anthropic may not train models on Customer Content from Services." —
 *     https://www.anthropic.com/legal/commercial-terms (B항, 2025-06-17 시행). 운영 키는 Max/Ultra 플랜에
 *     연결한 Claude Console 조직에서 발급한 API 키(Console = 상용 API).
 *   - Google 문의처 googlekrsupport@google.com(Google LLC privacy team), 보관(계정 관련 정보는 계정 삭제 시까지,
 *     법적 의무 이행을 위해 상거래관계 종료 후 5년 이상 가능) — https://policies.google.com/privacy/additional?hl=ko&gl=kr
 *     ('한국 거주자를 위한 개인정보 관련 추가 정보', 효력발생일 2026-05-13).
 *   - Vercel 문의처 privacy@vercel.com — https://vercel.com/legal/privacy-policy (2026-06-01 판). 기간을 따로
 *     적지 않고 "minimum necessary period" 라고만 하므로 그 밖의 정보는 'Vercel 정책에 따라' 로 적었다.
 *   - Vercel 런타임 로그 보관 Hobby 1시간 — https://vercel.com/docs/logs/runtime (Limits 표). 팀 요금제 hobby
 *     (2026-11-27 vercel api /v2/teams 확인). ⚠️ 요금제를 올리면(Pro 1일·Observability Plus 30일) 함께 고칠 것.
 *   - Vercel 실행 지역 워싱턴 D.C.(iad1): vercel.ts·next.config.ts 에 regions 설정 없음 → 신규 프로젝트 기본값 iad1
 *     (https://vercel.com/docs/functions/configuring-functions/region). 2026-11-27 Vercel API 로 프로젝트
 *     functionDefaultRegions=["iad1"] 확인, 운영 응답 x-vercel-id "icn1::iad1::…"(전달 거점 서울·실행 워싱턴).
 *     ⚠️ regions 를 바꾸면(예: icn1) 제5조·제6조 Vercel 행을 함께 고칠 것.
 *
 * 본문 근거(개정안 작성 2026-11-26, saju 신년업데이트 워크트리 기준):
 *   - 인증: Google 로그인(google_sign_in) → 백엔드가 Google ID 토큰 검증 후 자체 토큰 발급. Firebase 미사용.
 *   - 서버: Microsoft Azure Container Apps(한국 중부 리전) / DB: Supabase Postgres(AWS 서울 리전).
 *   - 서버 로그: Log Analytics 'saju-logs' (koreacentral, 보관 30일) — 2026-11-15 az CLI 확인.
 *   - AI: Anthropic Claude(Messages API, Anthropic, PBC · 미국) — 2026-11-15 결정·11-17 운영 전환.
 *     생년월일·출생시간·성별 원문과 이메일·Google 프로필 이름은 전송하지 않음. 닉네임(입력 시)·
 *     정밀 관측의 행성 배치 계산값은 전송. 'store=false' 같은 응답 저장 끔 설정 없음 →
 *     보관·학습 약속은 Anthropic 약관·정책으로 확인된 것만 적을 것.
 *     개인정보 문의처 privacy@anthropic.com — anthropic.com/legal/privacy 기준(2026-11-26 확인).
 *   - 결제: Google Play 인앱 결제(in_app_purchase) — 서버 스위치(app_config.paid_features_enabled)로 켬.
 *   - 광고·광고 식별자·Firebase Analytics·외부 오류 수집 SDK: 코드에 없음.
 *   - 앱 내 회원탈퇴 기능 없음 → 이메일 요청 + /paljaja/delete-account 안내 페이지.
 * 서비스 구현이 바뀌면(광고·분석 SDK 도입, 서버/DB 이전 등) 이 문서를 함께 개정할 것.
 */

// ── 공고일·시행일: 이 두 값만 바꾸면 본문 머리·바닥 표기가 함께 바뀐다 ──────────────
// 형식 "연-월-일"(예: "2026-11-27"). 이번 개정은 공고일 = 시행일 = 앱 1.1.0+14 출시일 (대표님 결정 2026-11-27).
const ANNOUNCED_ON = "2026-11-27";
const EFFECTIVE_ON = "2026-11-27";

/** "2027-01-20" → "2027년 1월 20일". 형식이 다르면 그대로 보여 준다. */
function toKoreanDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[1]}년 ${Number(m[2])}월 ${Number(m[3])}일`;
}

const ANNOUNCED_DATE = toKoreanDate(ANNOUNCED_ON);
const EFFECTIVE_DATE = toKoreanDate(EFFECTIVE_ON);

export const metadata: Metadata = {
  title: "2026년 11월 27일 운명관측소 개인정보처리방침",
  robots: { index: false },
  description: "운명관측소 서비스 개인정보처리방침 — 진주 정보통신",
  alternates: { canonical: `${SITE_URL}/paljaja/privacy` },
};

function Heading({ children }: { children: React.ReactNode }) {
  return <p className="font-semibold text-foreground">{children}</p>;
}

function Items({ children }: { children: React.ReactNode }) {
  return <ul className="mt-1.5 list-disc space-y-1 pl-5 text-foreground/80">{children}</ul>;
}

export default function PaljajaPrivacyPage() {
  return (
    <LegalDoc
      title="운명관측소 개인정보처리방침 (2026년 11월 27일판)"
      announcedDate={ANNOUNCED_DATE}
      effectiveDate={EFFECTIVE_DATE}
      intro={
        <>
          <p>
            진주 정보통신(jinju-ict)(이하 “개발자”)는 「개인정보 보호법」 등 관련
            법령을 준수하며, 이용자의 개인정보를 보호하고 권익을 보호하기 위하여
            다음과 같이 개인정보처리방침을 수립·공개합니다.
          </p>
          <p>
            본 개인정보처리방침은 운명관측소 앱과 웹 ‘내 행성 찾기’(이하 “서비스”)에
            적용됩니다. 서비스의 이전 명칭은 ‘팔자상담소’입니다.
          </p>
          <p>
            앱에서는 사주 풀이를 ‘내 별’, 운세를 ‘날씨’, 궁합을 ‘두 별’, AI 상담을
            ‘이야기’, 앱 안 재화를 ‘별가루’라고 부릅니다.
          </p>
        </>
      }
    >
      {/* 개정 안내 = saju docs/legal/2026-11-개인정보처리방침-공고문.md 본문. 별도 공지 페이지가 없어 방침 맨 위에 둔다.
          다음 개정 때 이 상자는 새 안내로 바꾸고, 이번 내용은 제12조 이력 줄로만 남긴다. */}
      <section
        aria-label="개인정보처리방침 개정 안내"
        className="rounded-sm border border-border bg-muted/40 px-4 py-3 text-sm leading-7 text-foreground/90 sm:text-[15px]"
      >
        <p className="font-semibold text-foreground">
          개인정보처리방침 개정 안내 ({ANNOUNCED_DATE} 공고 · {EFFECTIVE_DATE} 시행)
        </p>
        <p className="mt-1.5">
          새해 업데이트로 새 기능이 더해지면서, 그 기능에서 다루는 정보를 알기 쉽게 알려
          드리고자 개인정보처리방침을 고쳤습니다. 주요 변경 내용은 다음과 같습니다.
        </p>
        <Items>
          <li>
            앱 안에서 부를 이름으로 쓰는 닉네임(선택)을 처리 항목에 더했습니다. 입력하지
            않아도 이용할 수 있고, 내 별 정보 화면에서 언제든 바꾸거나 지울 수 있습니다.
          </li>
          <li>
            새 기능에서 다루는 정보를 더했습니다: 태어난 시각 맞추기·과거 확인 질문의 답, 내
            별 정보를 고친 기록, 정밀 관측 결과, 공유 링크와 그 열람 기록, 웹 ‘내 행성
            찾기’ 조회 정보(입력한 생년월일은 저장하지 않습니다), 별가루를 충전하는 경우의
            구매 정보.
          </li>
          <li>
            AI 풀이·이야기 답변을 만드는 Anthropic(미국)으로 보내는 정보에 닉네임(입력 시)과
            정밀 관측의 행성 배치 계산값을 더했습니다. (AI 처리 업체 표기는 2026년 11월
            26일에 이미 바로잡았습니다.)
          </li>
          <li>
            처리 위탁·국외 이전에 Google Play 인앱 결제(Google)와 웹사이트 운영(Vercel,
            미국)을 더하고, 국외로 이전받는 업체별 개인정보 문의처와 보유·이용 기간을 함께
            적었습니다.
          </li>
        </Items>
        <p className="mt-1.5">
          궁금한 점은 제11조의 문의처(teobaek830@gmail.com)로 문의해 주세요.
        </p>
      </section>

      <LegalArticle no={1} title="개인정보의 처리 목적">
        <p>개발자는 다음의 목적을 위하여 필요한 최소한의 개인정보를 처리합니다.</p>
        <div className="space-y-4">
          <div>
            <Heading>1. 회원 식별 및 관리</Heading>
            <Items>
              <li>Google 계정을 통한 로그인 및 이용자 식별</li>
              <li>로그인 전 이용 내역을 로그인한 계정으로 이어 주기</li>
              <li>부정 이용 방지 및 기능별 이용 횟수 제한 관리</li>
            </Items>
          </div>
          <div>
            <Heading>2. 서비스 제공</Heading>
            <Items>
              <li>사주 원국 계산 및 내 별(평생 사주) 풀이</li>
              <li>날씨(오늘·이달·올해의 운세) 풀이</li>
              <li>두 별(두 사람의 궁합) 풀이</li>
              <li>이야기(AI 상담) 제공 및 대화 기록 관리</li>
              <li>앱 안에서 이용자를 닉네임으로 부르기</li>
              <li>태어난 시각을 모르는 이용자의 태어난 시각 맞추기</li>
              <li>내 별 정보 고치기(입력 정보 정정) 및 고친 기록 관리</li>
              <li>행성 배치를 함께 살펴보는 정밀 관측 제공</li>
              <li>풀이 요약을 다른 사람에게 보여 주는 공유 링크 제공</li>
              <li>생성된 풀이 결과의 저장 및 다시 보기</li>
              <li>별가루 충전·사용·환불 처리 및 구매 확인</li>
              <li>웹 ‘내 행성 찾기’ 결과 제공</li>
            </Items>
          </div>
          <div>
            <Heading>3. 서비스 운영 및 개선</Heading>
            <Items>
              <li>기능 이용 현황 통계 분석</li>
              <li>오류 확인 및 서비스 안정성 개선</li>
              <li>풀이 품질 개선</li>
              <li>과거 확인 질문의 답을 이용한 풀이·태어난 시각 추정 방법 개선</li>
              <li>웹 ‘내 행성 찾기’ 이용 통계 및 앱 설치 유입 경로 분석</li>
            </Items>
          </div>
        </div>
      </LegalArticle>

      <LegalArticle no={2} title="처리하는 개인정보의 항목">
        <p>개발자는 다음과 같은 개인정보를 처리합니다.</p>
        <table className="w-full border-collapse text-xs leading-6 sm:text-sm">
          <thead>
            <tr>
              <LegalTh>구분</LegalTh>
              <LegalTh>처리 항목</LegalTh>
              <LegalTh>처리 목적</LegalTh>
            </tr>
          </thead>
          <tbody>
            <tr>
              <LegalTd>회원 정보</LegalTd>
              <LegalTd>
                Google 계정 고유 식별자, 이메일 주소, Google 프로필 이름, 서비스 내부 회원
                식별자
              </LegalTd>
              <LegalTd>로그인 및 회원 식별</LegalTd>
            </tr>
            <tr>
              <LegalTd>임시 이용 정보</LegalTd>
              <LegalTd>로그인 전 앱 이용 시 발급되는 임시 이용자 식별값</LegalTd>
              <LegalTd>로그인 전 이용 내역 보관 및 로그인 계정으로의 연결</LegalTd>
            </tr>
            <tr>
              <LegalTd>사주 정보(내 별 정보)</LegalTd>
              <LegalTd>
                (필수) 생년월일, 성별, 양력/음력 및 윤달 구분
                <br />
                (선택) 닉네임, 출생시간, 출생 도시, 직업, 연애·결혼 상태
                <br />
                (생성) 위 정보로 계산한 사주 원국(8글자·오행·십신 등), 출생 도시의
                위치(좌표)·시간대
              </LegalTd>
              <LegalTd>
                사주·행성 배치 계산, 맞춤형 풀이·이야기 제공, 앱 안에서 이용자를 부르는
                호칭(닉네임)
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>내 별 정보 고친 기록</LegalTd>
              <LegalTd>고치기 전의 사주 정보(위 항목), 고친 이유(선택지), 고친 일시</LegalTd>
              <LegalTd>고친 기록 관리, 무료로 고칠 수 있는 횟수 확인, 고치기 전 풀이 보관</LegalTd>
            </tr>
            <tr>
              <LegalTd>태어난 시각 맞추기·과거 확인 질문 정보</LegalTd>
              <LegalTd>
                간이 질문의 답(낮·밤, 가까운 시간대), 과거 확인 질문(특정 해 전후의 큰 변화
                여부)의 답과 (선택) 한 줄 메모, 질문을 건너뛰었는지 여부, 추정한 태어난
                시각과 후보 시간대
              </LegalTd>
              <LegalTd>태어난 시각 추정, 정밀 관측 계산, 풀이·추정 품질 개선</LegalTd>
            </tr>
            <tr>
              <LegalTd>두 별(궁합) 상대방 정보</LegalTd>
              <LegalTd>
                이용자가 입력한 상대방의 생년월일, 성별, 양력/음력 구분, (선택) 출생시간·
                출생 도시·직업, 두 사람의 관계 유형
              </LegalTd>
              <LegalTd>두 별(궁합) 풀이 제공</LegalTd>
            </tr>
            <tr>
              <LegalTd>이야기(AI 상담) 정보</LegalTd>
              <LegalTd>
                이야기 분야, 이용자가 입력한 질문 내용, AI 답변 내용, 이야기 일시, (제공 시)
                대화를 정리한 리포트
              </LegalTd>
              <LegalTd>이야기 제공 및 대화 기록 관리</LegalTd>
            </tr>
            <tr>
              <LegalTd>풀이 결과</LegalTd>
              <LegalTd>
                AI가 생성한 내 별·날씨·두 별 풀이 결과, 정밀 관측 결과(행성 배치 계산값
                포함), 풀이에 대한 이용자 평가(제공 시)
              </LegalTd>
              <LegalTd>풀이 결과 다시 보기 및 풀이 품질 개선</LegalTd>
            </tr>
            <tr>
              <LegalTd>공유 정보</LegalTd>
              <LegalTd>
                공유 링크 주소, 공유 요약(오행 행성·오행 분포·대표 한 줄·키워드), 공유 링크
                열람 일시와 열람한 브라우저 정보(User-Agent)
              </LegalTd>
              <LegalTd>공유 페이지 제공 및 공유 이용 통계</LegalTd>
            </tr>
            <tr>
              <LegalTd>별가루 이용 정보</LegalTd>
              <LegalTd>
                별가루 충전·사용·환불·지급 내역(일시, 수량, 사유, 관련 상품), Google Play가
                알려 주는 구매 정보(주문 번호, 구매 토큰, 상품, 구매 시각·상태, 국가 코드
                등), 결제 때 Google Play에 함께 보내는 서비스 내부 회원 식별자
              </LegalTd>
              <LegalTd>
                별가루 충전·사용·환불 처리, 구매 확인, 부정 결제 방지, 분쟁 대응
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>서비스 이용 기록</LegalTd>
              <LegalTd>
                화면 진입, 기능 이용, 오류 발생 등 앱 내 이용 이벤트와 그 발생 일시, 기능별
                무료 이용 횟수 확인을 위한 이용 내역
              </LegalTd>
              <LegalTd>이용 통계 분석, 무료 횟수 관리 및 서비스 개선</LegalTd>
            </tr>
            <tr>
              <LegalTd>웹 ‘내 행성 찾기’ 조회 정보</LegalTd>
              <LegalTd>
                (입력, 저장하지 않음) 생년월일, 양력/음력 및 윤달 구분, (선택) 태어난 시각
                <br />
                (저장) 결과 오행, 다섯 기운의 개수, 시각 입력 여부, 양력/음력 구분, 유입 경로
                표시, 조회 일시 — 입력한 생년월일을 되짚을 수 없는 값
              </LegalTd>
              <LegalTd>오행 행성 유형 결과 제공, 이용 통계</LegalTd>
            </tr>
            <tr>
              <LegalTd>웹 ‘내 행성 찾기’ 접속 정보</LegalTd>
              <LegalTd>접속 IP 주소</LegalTd>
              <LegalTd>
                조회 횟수 제한 및 부정 이용 방지 (데이터베이스에 저장하지 않음)
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>자동 생성 정보</LegalTd>
              <LegalTd>
                서버 접속 과정에서 생성되는 IP 주소, 접속 일시, 요청 경로, 기기·앱 정보,
                서버 오류 로그
              </LegalTd>
              <LegalTd>서비스 운영, 보안 및 오류 분석</LegalTd>
            </tr>
          </tbody>
        </table>
        <ul className="list-disc space-y-1 pl-5 text-muted-foreground">
          <li>
            서비스 이용 기록에는 생년월일·출생 도시 등 사주 정보의 원문을 포함하지
            않습니다.
          </li>
          <li>
            선택 항목인 닉네임은 입력하지 않아도 서비스를 이용할 수 있으며, 내 별 정보
            화면에서 언제든 바꾸거나 지울 수 있습니다. 닉네임은 AI 풀이·이야기에서
            이용자를 부르는 데에도 쓰이므로(제6조), 실명이나 연락처 대신 부르기 편한
            별칭을 쓰시길 권합니다.
          </li>
          <li>
            과거 확인 질문의 메모란에는 다른 사람을 알아볼 수 있는 정보나 민감한 정보를
            적지 않도록 유의해 주시기 바랍니다.
          </li>
          <li>
            웹 ‘내 행성 찾기’에 입력한 생년월일은 결과를 보여 주는 데만 쓰고 저장하지
            않습니다. 웹 ‘내 행성 찾기’는 로그인이나 닉네임 입력 없이 이용합니다.
          </li>
          <li>
            웹에서 앱 스토어로 이동할 때 붙는 유입 경로 표시(utm)는 개인을 식별하지 않는
            정보입니다.
          </li>
          <li>
            공유 링크를 받은 사람에게는 공유 요약만 보이며, 생년월일·출생시간·사주
            8글자·풀이 전문·이름은 보이지 않습니다. 공유 링크 열람 기록에는 IP 주소를
            저장하지 않습니다.
          </li>
          <li>
            두 별(궁합) 기능을 이용하는 경우, 이용자는 상대방의 정보를 상대방이 동의한
            범위에서 입력해 주시기 바랍니다.
          </li>
          <li>
            이야기(AI 상담) 질문란에는 이름, 연락처 등 다른 사람을 식별할 수 있는 정보나
            민감한 정보를 입력하지 않도록 유의해 주시기 바랍니다.
          </li>
          <li>
            현재 서비스는 광고, 광고 식별자(ADID) 수집, 외부 분석 도구(Firebase Analytics
            등)를 이용하지 않습니다. 이를 도입하는 경우 본 방침을 개정하여 사전에
            안내합니다.
          </li>
          <li>별가루 충전은 Google Play 인앱 결제로만 이루어집니다.</li>
          <li>
            개발자는 신용카드 번호, 계좌번호 등 금융정보를 수집하거나 저장하지 않습니다.
            결제 수단 정보는 Google Play가 처리하며 개발자에게 전달되지 않습니다.
          </li>
        </ul>
      </LegalArticle>

      <LegalArticle no={3} title="개인정보의 보유 및 이용기간">
        <p>
          개발자는 개인정보를 처리 목적이 달성될 때까지 보유하며, 항목별 보유기간은
          다음과 같습니다.
        </p>
        <div className="space-y-3">
          <div>
            <Heading>
              1. 회원 정보, 사주 정보(닉네임 포함), 내 별 정보 고친 기록, 태어난 시각
              맞추기·과거 확인 질문 정보, 두 별 상대방 정보, 이야기 정보, 풀이 결과(정밀
              관측 포함), 공유 정보, 서비스 이용 기록
            </Heading>
            <Items>
              <li>회원 탈퇴(계정 삭제) 시까지</li>
              {/* 법무 확인: 닉네임을 지워도 옛 값이 고친 기록(이전 버전 행)·옛 풀이 본문에 남는다 —
                  '탈퇴 시까지 보관 + 요청 시 삭제'로 충분한지 (대조표 3장 4번) */}
              <li>
                닉네임 등 내 별 정보를 바꾸거나 지우면 화면과 이후 풀이에는 새 값만
                쓰입니다. 다만 고치기 전의 값은 고친 기록으로 회원 탈퇴 시까지 보관됩니다.
                고치기 전 기록의 삭제를 원하시면 제11조의 문의처로 요청하실 수 있습니다.
              </li>
            </Items>
          </div>
          <div>
            <Heading>2. 자동 생성 정보(서버 로그)</Heading>
            <Items>
              <li>수집일로부터 30일이 지나면 자동 삭제</li>
            </Items>
          </div>
          <div>
            <Heading>3. 웹 ‘내 행성 찾기’</Heading>
            <Items>
              <li>
                입력한 생년월일·양력/음력 구분·태어난 시각: 저장하지 않음 (결과를 만든 뒤
                즉시 파기)
              </li>
              {/* 확인 필요: IP 키가 메모리에서 지워지는 시점(rate_limit._prune — 1시간 창이 지나도
                  키는 5만 개 초과·재시작 때까지 남음). "1시간 뒤 파기"로 쓰려면 코드 보완 먼저. */}
              <li>
                접속 IP 주소: 조회 횟수 제한에 필요한 동안 서버 메모리에서만 쓰고,
                데이터베이스에 저장하지 않음
              </li>
              <li>
                결과 오행·다섯 기운 개수 등 입력을 되짚을 수 없는 값: 개인을 알아볼 수 없는
                통계로 보관
              </li>
            </Items>
          </div>
          <div>
            {/* 법무 확인: 전자상거래법 보존 기간·탈퇴 후 분리 보관 방식 (대조표 3장 9번).
                코드가 이 문구대로 탈퇴 후에도 결제 기록을 남기는지 게시 전 확인(대조표 4장 1번). */}
            <Heading>4. 별가루 이용 정보 중 법령상 보존 대상</Heading>
            <Items>
              <li>
                「전자상거래 등에서의 소비자보호에 관한 법률」에 따라 계약 또는 청약철회
                등에 관한 기록 5년, 대금결제 및 재화 등의 공급에 관한 기록 5년, 소비자의
                불만 또는 분쟁처리에 관한 기록 3년
              </li>
              <li>회원 탈퇴 후에도 위 기간 동안 다른 정보와 분리하여 보관한 뒤 삭제</li>
            </Items>
          </div>
          <div>
            <Heading>5. 법령상 보존 의무가 있는 정보</Heading>
            <Items>
              <li>관계 법령에서 정한 기간 동안 보관</li>
            </Items>
          </div>
        </div>
      </LegalArticle>

      <LegalArticle no={4} title="회원 탈퇴 및 개인정보 삭제 요청">
        <p>
          이용자는 언제든지 회원 탈퇴(계정 및 관련 데이터 삭제)를 요청할 수 있습니다.
          제11조의 문의 이메일로 요청하실 수 있으며, 자세한 방법은{" "}
          <a
            href="/paljaja/delete-account"
            className="underline underline-offset-2 hover:text-foreground"
          >
            계정 삭제 요청 안내
          </a>{" "}
          페이지에서 확인하실 수 있습니다.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            요청 시 서비스에 로그인한 Google 계정 이메일을 기재해 주시면, 본인 확인 후
            지체 없이 처리합니다.
          </li>
          <li>
            계정이 삭제되면 해당 계정에 연결된 사주 정보(닉네임 포함), 내 별 정보 고친
            기록, 태어난 시각 맞추기·과거 확인 질문 정보, 두 별 상대방 정보, 이야기 기록,
            풀이 결과(정밀 관측 포함), 공유 링크와 그 열람 기록, 서비스 이용 기록이 함께
            삭제됩니다.
          </li>
          <li>계정이 삭제되면 그동안 만든 공유 링크도 닫혀 더 이상 열리지 않습니다.</li>
          {/* 법무 확인: 쓰지 않은 유료 별가루의 환불 안내(이용약관 청약철회 조항과 함께). */}
          <li>
            별가루 이용 정보 중 제3조 4호의 법령상 보존 대상은 정해진 기간 동안 분리
            보관한 뒤 삭제합니다. 회원 탈퇴 시 남은 별가루는 소멸합니다.
          </li>
          <li>
            회원 탈퇴 없이 특정 이야기 기록이나 고치기 전 내 별 정보 등 일부 정보의 삭제를
            원하는 경우에도 같은 방법으로 요청하실 수 있습니다.
          </li>
          <li>
            클라우드 서비스 제공업체의 시스템 백업 등에 일부 정보가 남아 있는 경우, 해당
            정보는 제공업체의 정책에 따라 삭제됩니다.
          </li>
          <li>
            앱에서 로그아웃하면 기기에 저장된 로그인 정보가 삭제됩니다. 다만 로그아웃만으로
            서버에 저장된 정보가 삭제되지는 않습니다.
          </li>
          <li>
            웹 ‘내 행성 찾기’는 입력한 생년월일을 저장하지 않으므로 따로 삭제를 요청하실
            정보가 없습니다.
          </li>
        </ul>
      </LegalArticle>

      <LegalArticle no={5} title="개인정보의 제3자 제공 및 처리위탁">
        <p>
          개발자는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 서비스 제공을
          위하여 다음과 같이 개인정보 처리 업무를 외부 업체에 위탁하고 있습니다.
        </p>
        <table className="w-full border-collapse text-xs leading-6 sm:text-sm">
          <thead>
            <tr>
              <LegalTh>수탁자</LegalTh>
              <LegalTh>위탁 업무</LegalTh>
              <LegalTh>처리 항목</LegalTh>
            </tr>
          </thead>
          <tbody>
            {/* 법무 확인: Google Play 결제에서 Google 을 수탁자로 적을지, 별도 처리자(플랫폼
                사업자)로 안내할지 (대조표 3장 7번). */}
            <tr>
              <LegalTd>Google LLC</LegalTd>
              <LegalTd>
                Google 계정 로그인 인증
                <br />
                Google Play 인앱 결제 처리, 구매 확인 및 환불·취소 조회
              </LegalTd>
              <LegalTd>
                Google 계정 인증 정보
                <br />
                구매 정보, 서비스 내부 회원 식별자
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>Microsoft Corporation</LegalTd>
              <LegalTd>서버 운영(Microsoft Azure) 및 서버 로그 처리</LegalTd>
              <LegalTd>서버 처리 과정의 개인정보, 자동 생성 정보</LegalTd>
            </tr>
            <tr>
              <LegalTd>Supabase, Inc.</LegalTd>
              <LegalTd>데이터베이스 운영 및 데이터 저장</LegalTd>
              <LegalTd>서비스 데이터베이스에 저장되는 개인정보(제2조의 항목)</LegalTd>
            </tr>
            <tr>
              <LegalTd>Anthropic, PBC</LegalTd>
              <LegalTd>AI 풀이·정밀 관측·이야기 답변 생성</LegalTd>
              <LegalTd>제6조에 기재된 항목</LegalTd>
            </tr>
            {/* 실행 지역(iad1)·로그 보관(Hobby 1시간)은 파일 머리 주석의 근거로 확인(2026-11-27).
                법무 확인: Vercel 을 위탁·국외 이전으로 함께 적는 방식이 맞는지 (대조표 3장 8번). */}
            <tr>
              <LegalTd>Vercel Inc.</LegalTd>
              <LegalTd>
                웹사이트(개인정보처리방침·공유 페이지·웹 ‘내 행성 찾기’) 운영
              </LegalTd>
              <LegalTd>
                웹 접속 정보, 웹 ‘내 행성 찾기’ 입력값(전달만 하고 저장하지 않음)
              </LegalTd>
            </tr>
          </tbody>
        </table>
      </LegalArticle>

      <LegalArticle no={6} title="개인정보의 국외 이전">
        <p>
          서비스의 서버는 Microsoft Azure 한국 중부(서울) 리전에서, 데이터베이스는
          Supabase(AWS 서울 리전)에서 운영되며, 서버 로그도 Microsoft Azure 한국 중부
          리전에 보관됩니다. 다만 AI 풀이·정밀 관측·이야기 기능 제공 등을 위하여 다음
          정보가 국외로 전송되며, 클라우드 서비스의 인증·운영 과정에서 정보가 국외에서
          처리될 수 있습니다.
        </p>
        {/* 법무 확인: 국외 이전 공개 항목 범위(연락처·보유 기간 열)와 법적 근거 (대조표 3장 5번). */}
        <table className="w-full border-collapse text-xs leading-6 sm:text-sm">
          <thead>
            <tr>
              <LegalTh>이전받는 자 (연락처)</LegalTh>
              <LegalTh>이전 국가</LegalTh>
              <LegalTh>이전 항목</LegalTh>
              <LegalTh>이전 목적 · 시기 · 방법</LegalTh>
              <LegalTh>보유 · 이용 기간</LegalTh>
            </tr>
          </thead>
          <tbody>
            <tr>
              <LegalTd>
                Anthropic, PBC
                <br />
                (개인정보 문의: privacy@anthropic.com)
              </LegalTd>
              <LegalTd>미국</LegalTd>
              <LegalTd>
                사주 원국 계산값(8글자·일간·오행·십신·납음 등), 운세 계산값, (입력 시)
                닉네임·직업·연애·결혼 상태, 두 별 관계 유형 및 궁합 계산값, 이야기 분야,
                이야기 질문 내용 및 최근 대화 내용, (정밀 관측 이용 시) 행성 배치
                계산값(행성의 자리, 인생 시기와 그 시작 나이 등)
              </LegalTd>
              <LegalTd>
                AI 풀이·정밀 관측·이야기 답변 생성 / 해당 기능 이용 시마다 / 암호화된
                네트워크(HTTPS)를 통한 API 전송
              </LegalTd>
              <LegalTd>
                받은 날 또는 생성된 날부터 30일 이내 자동 삭제 (예외는 아래 안내 참고)
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>
                Google LLC
                <br />
                (개인정보 문의: googlekrsupport@google.com)
              </LegalTd>
              <LegalTd>미국 등 Google 데이터센터 소재 국가</LegalTd>
              <LegalTd>
                Google 계정 인증 정보
                <br />
                구매 정보, 서비스 내부 회원 식별자
              </LegalTd>
              <LegalTd>
                로그인 인증 및 인앱 결제 처리·구매 확인 / 로그인·결제 시마다 / 암호화된
                네트워크(HTTPS)를 통한 전송
              </LegalTd>
              <LegalTd>
                Google 개인정보처리방침에 따름 (Google 계정 관련 정보는 Google 계정 삭제
                시까지, 법령상 보관 의무가 있는 거래 기록은 상거래 관계가 끝난 뒤 5년 이상
                보관될 수 있음)
              </LegalTd>
            </tr>
            <tr>
              <LegalTd>
                Vercel Inc.
                <br />
                (개인정보 문의: privacy@vercel.com)
              </LegalTd>
              <LegalTd>미국 (웹 서버 실행 지역: 워싱턴 D.C.)</LegalTd>
              <LegalTd>웹 접속 정보, 웹 ‘내 행성 찾기’ 입력값</LegalTd>
              <LegalTd>
                웹 페이지 제공 / 웹 이용 시마다 / 암호화된 네트워크(HTTPS)를 통한 전송
              </LegalTd>
              <LegalTd>
                웹 서버 실행 기록(런타임 로그)은 1시간 보관, 그 밖의 정보는 Vercel의 정책에
                따라 처리·보관 (웹 ‘내 행성 찾기’ 입력값은 전달만 하고 저장하지 않음)
              </LegalTd>
            </tr>
          </tbody>
        </table>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            Anthropic으로는 생년월일·출생시간·성별의 원문, 이메일 주소, Google 프로필
            이름을 전송하지 않습니다. 다만 이용자가 입력한 닉네임과 이야기 질문 내용은
            그대로 전송됩니다.
          </li>
          {/* 근거: 파일 머리 주석의 Anthropic 상용 약관 B항(학습 금지)·Privacy Center 보관 안내(30일·최대 2년).
              Anthropic 이 정책을 바꾸면 이 줄과 표의 보유 기간 칸을 함께 고칠 것. */}
          <li>
            Anthropic의 상용 API 약관에 따라 전송된 정보는 AI 모델 학습에 쓰이지 않으며,
            Anthropic의 데이터 보관 정책에 따라 받은 날 또는 생성된 날부터 30일 이내에 자동
            삭제됩니다. 다만 Anthropic의 이용정책 위반 여부 검토 대상으로 자동 분류된 경우
            최대 2년, 법령상 보관이 필요한 경우 그 기간 동안 보관될 수 있습니다.
          </li>
          <li>
            국외 이전을 원하지 않는 경우 AI 풀이·이야기 기능 이용을 중단하거나 회원 탈퇴를
            요청할 수 있습니다. 이 경우 AI 기반 풀이·정밀 관측·이야기 기능을 이용할 수
            없습니다. 닉네임을 비워 두면 닉네임은 전송되지 않습니다.
          </li>
        </ul>
      </LegalArticle>

      <LegalArticle no={7} title="개인정보의 파기 절차 및 방법">
        <p>
          개발자는 개인정보의 보유기간이 경과하거나 처리 목적이 달성된 경우 지체 없이
          개인정보를 파기합니다. 전자적 파일 형태의 개인정보는 복구 또는 재생되지
          않도록 안전한 기술적 방법을 이용하여 삭제합니다.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            웹 ‘내 행성 찾기’에 입력한 생년월일 등은 결과를 만든 뒤 저장하지 않고 바로
            버립니다.
          </li>
          <li>
            법령에 따라 보존해야 하는 정보는 다른 정보와 분리하여 보관하고, 보존 기간이
            끝나면 지체 없이 파기합니다.
          </li>
        </ul>
      </LegalArticle>

      <LegalArticle no={8} title="이용자의 권리와 행사 방법">
        <p>이용자는 언제든지 다음의 권리를 행사할 수 있습니다.</p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>개인정보 열람</li>
          <li>개인정보 정정</li>
          <li>개인정보 삭제</li>
          <li>개인정보 처리정지 요청</li>
          <li>회원 탈퇴</li>
        </ul>
        <p>
          권리 행사는 제11조의 문의처를 통해 요청할 수 있으며, 개발자는 관련 법령에
          따라 지체 없이 처리합니다. 닉네임·출생 도시·직업·연애 상태 등 내 별 정보는
          앱의 내 별 정보 화면에서 직접 고칠 수도 있습니다.
        </p>
      </LegalArticle>

      <LegalArticle no={9} title="개인정보의 안전성 확보조치">
        <p>개발자는 개인정보 보호를 위하여 다음과 같은 조치를 시행합니다.</p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>앱과 서버 간 HTTPS 기반 암호화 통신</li>
          <li>Google 로그인 토큰의 서버 측 검증 및 자체 인증 토큰 발급</li>
          <li>기기 내 로그인 정보의 보안 저장소 보관</li>
          <li>데이터베이스 및 서버 접근 권한 최소화</li>
          <li>API 키 등 인증 정보의 서버 측 분리 보관</li>
        </ul>
      </LegalArticle>

      <LegalArticle no={10} title="아동의 개인정보">
        <p>
          본 서비스는 만 14세 미만 아동을 대상으로 하지 않습니다. 만 14세 미만 아동의
          개인정보가 수집된 사실이 확인되는 경우 해당 정보는 지체 없이 삭제합니다.
        </p>
      </LegalArticle>

      <LegalArticle no={11} title="개인정보 보호책임자">
        <p>
          개발자는 개인정보 처리에 관한 업무를 총괄하기 위하여 아래와 같이 개인정보
          보호책임자를 지정합니다.
        </p>
        {/* 법무 확인: 사업자 등록 후 상호·대표자·개인정보 보호책임자 성명 반영 여부 (대조표 3장 11번). */}
        <div className="rounded-sm border border-border bg-muted/40 px-4 py-3">
          <p className="font-semibold text-foreground">개발자</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-foreground/80">
            <li>상호 : 진주 정보통신 (jinju-ict)</li>
            <li>
              이메일 :{" "}
              <a
                href="mailto:teobaek830@gmail.com"
                className="underline underline-offset-2 hover:text-foreground"
              >
                teobaek830@gmail.com
              </a>
            </li>
          </ul>
        </div>
        <p>
          개인정보와 관련한 문의, 회원 탈퇴·삭제 요청, 불만 및 피해구제는 위 이메일을
          통해 접수하실 수 있습니다.
        </p>
      </LegalArticle>

      <LegalArticle no={12} title="개인정보처리방침의 변경">
        <p>
          본 개인정보처리방침은 관련 법령 또는 서비스의 변경사항을 반영하기 위하여
          수정될 수 있습니다. 중요한 변경사항이 있는 경우 서비스 내 공지사항 또는
          개인정보처리방침 페이지를 통하여 사전에 안내합니다.
        </p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            현재 개인정보처리방침: 2026년 11월 27일 공고·시행 — 닉네임(선택)과 새 기능(태어난
            시각 맞추기·과거 확인 질문, 내 별 정보 고친 기록, 정밀 관측, 공유 링크, 웹 ‘내
            행성 찾기’)의 처리 정보, 별가루 구매 정보 추가 / Anthropic 전송 항목에 닉네임·행성
            배치 계산값 추가 / 위탁·국외 이전에 Google Play 결제·Vercel 추가, 업체별 문의처와
            보유·이용 기간 기재 (본문 맨 위 ‘개정 안내’ 참고)
          </li>
          <li>
            이전 개인정보처리방침: 2026년 11월 15일 공고·시행 (2026년 11월 26일 AI 처리
            업체 표기를 Anthropic, PBC로 정정)
          </li>
          <li>
            이전 개인정보처리방침: 2026년 6월 26일 공고·시행 (서비스명 ‘팔자상담소’)
          </li>
        </ul>
      </LegalArticle>
    </LegalDoc>
  );
}
