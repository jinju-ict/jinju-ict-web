import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc } from "@/components/legal/legal-doc";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "운명관측소 고객지원",
  description: "운명관측소 로그인, 관측 기록, 알림, AI 정보 제공과 계정 삭제에 관한 안내입니다.",
  alternates: { canonical: `${SITE_URL}/paljaja/support` },
};

const questions = [
  ["기기를 바꾼 뒤 내 별을 어떻게 찾나요?",
    "처음 로그인할 때 쓴 계정과 로그인 방식을 선택해 주세요. Apple에서 이메일을 가렸다면 이전과 같은 Apple 계정으로 로그인해 주세요."],
  ["이미 열어 본 달력을 어디서 찾나요?",
    "관측 기록에서 정밀 관측을 선택해 주세요. 내 별을 고쳤다면 달력을 처음 열었던 별과 해당 월을 확인해 주세요."],
  ["이야기는 언제 시작할 수 있나요?",
    "날씨에서 오늘, 이달, 올해의 날씨를 모두 확인한 뒤 오른쪽 아래 이야기 버튼을 눌러 주세요."],
  ["iPhone에서 AI 정보 제공 동의를 바꿀 수 있나요?",
    "홈에서 ‘내 별 정보 · 고치기’를 열고 ‘AI 정보 제공’을 선택해 주세요. 동의를 철회하면 이 기기에서 새로운 AI 풀이를 요청할 수 없습니다. 이전에 보낸 정보에 관해서는 아래 개인정보 문의처로 연락해 주세요."],
  ["iPhone에 알림이 오지 않아요.",
    "설정 앱의 알림에서 운명관측소의 알림을 허용했는지 확인해 주세요. 앱 홈의 종 모양 버튼을 눌러 신청 상태도 확인해 주세요."],
  ["부적절한 AI 답변을 신고하려면 어떻게 하나요?",
    "이야기 답변 아래 ‘답변 신고’를 누르고 사유를 선택하세요. 담당자가 해당 답변을 확인할 수 있습니다. 신고에 문제가 있다면 대화 원문 없이 접수 번호로 문의해 주세요."],
  ["계정을 삭제하려면 어떻게 하나요?",
    "앱의 ‘계정 삭제’에서 안내를 읽고 신청해 주세요. 남은 별가루는 소멸하며 같은 로그인 계정으로는 365일 동안 다시 가입할 수 없습니다. 앱을 열 수 없다면 아래 계정 삭제 안내에서 이메일로 요청하실 수 있습니다."],
];

const contact = "admin@jinju-ict.com";
const privacy = "teobaek830@gmail.com";
const linkStyle = "underline underline-offset-4 break-all";

export default function SupportPage() {
  return (
    <LegalDoc title="운명관측소 고객지원" intro={<p>진주 정보통신에서 운명관측소 이용을 도와드립니다.</p>}>
      <section className="space-y-3 rounded-lg border border-border bg-muted/40 p-5 leading-7">
        <h2 className="text-lg font-bold">앱 이용 문의</h2>
        <a className={linkStyle} href={`mailto:${contact}?subject=${encodeURIComponent("운명관측소 이용 문의")}`}>{contact}</a>
        <p>기기 모델, 운영체제와 앱 버전, 문제가 생긴 시각과 화면을 알려 주세요.</p>
        <p className="text-sm text-muted-foreground">비밀번호, 인증번호, 생년월일시, 결제 정보, 대화 원문은 보내지 마세요. 화면 사진에서도 개인정보는 가려 주세요.</p>
      </section>
      <section className="my-10">
        <h2 className="mb-3 text-lg font-bold">자주 묻는 질문</h2>
        {questions.map(([question, answer]) => (
          <details className="border-b border-border" key={question}>
            <summary className="cursor-pointer py-4 font-semibold">{question}</summary>
            <p className="pb-5 leading-7 text-foreground/90">{answer}</p>
          </details>
        ))}
      </section>
      <section className="space-y-4">
        <h2 className="text-lg font-bold">개인정보 문의</h2>
        <a className={linkStyle} href={`mailto:${privacy}`}>{privacy}</a>
        <div className="flex flex-wrap gap-5">
          <Link className={linkStyle} href="/paljaja/privacy">개인정보처리방침</Link>
          <Link className={linkStyle} href="/paljaja/delete-account">계정 삭제 안내</Link>
        </div>
      </section>
      <section id="credits" className="mt-10 space-y-3 border-t border-border pt-6 text-sm leading-7">
        <h2 className="text-lg font-bold">앱 자료 출처와 이용 조건</h2>
        <p>
          도시 좌표와 시간대는 <a className={linkStyle} href="https://www.geonames.org/">GeoNames</a>의{" "}
          <a className={linkStyle} href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> 자료에서
          필요한 항목을 선별하고 한글 표기와 도시명 연결을 보완했습니다.
        </p>
        <p>
          절기와 행성 위치를 계산할 때 <a className={linkStyle} href="https://ssd.jpl.nasa.gov/planets/eph_export.html">NASA/JPL Solar System Dynamics</a>의 DE421 천체력 자료를 이용합니다.
        </p>
        <p>
          맞춤 풀이와 이야기는 Anthropic의 Claude가 생성합니다. 웹 검색에는 Tavily를 사용하며
          대화에 표시되는 출처를 누르면 원문으로 이동합니다. 원문의 권리는 각 저작권자에게 있습니다.
          AI 답변은 부정확할 수 있으니 중요한 정보는 원문에서 확인해 주세요.
        </p>
        <p>
          Gaegu, 고운돋움, Roboto Mono, 나눔손글씨 펜을 사용하며
          각 글꼴의 <a className={linkStyle} href="https://openfontlicense.org/open-font-license-official-text/">SIL Open Font License</a>를 앱에 포함했습니다.
        </p>
        <a className={linkStyle} href="/paljaja/ios-1.3.2-licenses.txt">iOS 1.3.2 외부 라이브러리 저작권 및 이용 조건 원문</a>
      </section>
    </LegalDoc>
  );
}
