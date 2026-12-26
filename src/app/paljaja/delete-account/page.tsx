import type { Metadata } from "next";
import { LegalDoc } from "@/components/legal/legal-doc";
import { SITE_URL } from "@/lib/site";



const CONTACT_EMAIL = "teobaek830@gmail.com";
const MAIL_SUBJECT = "[운명관측소] 계정 삭제 요청";
const MAIL_BODY = [
  "운명관측소 계정 삭제를 요청합니다.",
  "",
  "- 로그인 방법과 앱에 등록한 이메일: ",
  "- 요청 내용: 계정 및 전체 데이터 삭제 (일부 데이터만 삭제를 원하시면 적어 주세요)",
].join("\n");
const MAILTO = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
  MAIL_SUBJECT,
)}&body=${encodeURIComponent(MAIL_BODY)}`;

export const metadata: Metadata = {
  title: "운명관측소 계정 삭제 요청",
  description: "운명관측소 계정 및 데이터 삭제 요청 방법 — 진주 정보통신",
  alternates: { canonical: `${SITE_URL}/paljaja/delete-account` },
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="text-base font-bold text-foreground sm:text-lg">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-7 text-foreground/90 sm:text-[15px]">
        {children}
      </div>
    </section>
  );
}

export default function PaljajaDeleteAccountPage() {
  return (
    <LegalDoc
      title="운명관측소 계정 삭제 요청"
      intro={
        <p>
          진주 정보통신(jinju-ict)이 제공하는 운명관측소 앱의 계정과 관련 데이터 삭제를
          요청하는 방법을 안내합니다. 앱을 설치하지 않은 상태에서도 아래 방법으로 요청할
          수 있습니다.
        </p>
      }
    >
      <Section title="1. 삭제 요청 방법">
        <p>앱 홈 → 내 별 정보 · 고치기 → 계정 삭제에서 삭제하기를 선택하세요.
          iPhone의 로그인 전 임시 계정은 첫 입력 화면의 계정 삭제에서도 지울 수 있습니다.
          Apple로 로그인했다면 본인 확인을 다시 요청할 수 있습니다.
          계정 삭제 후에도 Apple 계정의 ‘Apple로 로그인’ 목록에 앱이 표시되면 기기 설정에서 연결을 해제할 수 있습니다.
          Apple에서 연결만 해제하면 서비스의 회원 정보가 삭제되지 않으므로 앱이나 아래 이메일로 삭제를 요청하세요.</p>
        <p>앱을 열 수 없는 경우 이메일로도 요청하실 수 있습니다.</p>
        <ol className="list-decimal space-y-1 pl-5 text-foreground/80">
          <li>
            아래 이메일 주소로 계정 삭제 요청 메일을 보내 주세요.
            <div className="mt-2 rounded-sm border border-border bg-muted/40 px-4 py-3">
              <a
                href={MAILTO}
                className="font-semibold text-foreground underline underline-offset-2"
              >
                {CONTACT_EMAIL}
              </a>
              <p className="mt-1 text-muted-foreground">제목: {MAIL_SUBJECT}</p>
            </div>
          </li>
          <li>
            본문에 <strong>로그인 방법과 앱에 등록한 이메일</strong>을 적어 주세요.
            Apple에서 이메일을 가렸다면 앱에 연결된 중계 이메일을 사용하실 수 있습니다. 비밀번호나 인증번호는 보내지 마세요.
          </li>
          <li>요청을 확인한 뒤 지체 없이 삭제하고, 처리 결과를 이메일로 알려 드립니다.</li>
        </ol>
      </Section>

      <Section title="2. 삭제되는 데이터">
        <p>계정이 삭제되면 해당 계정에 연결된 아래 데이터가 모두 함께 삭제됩니다.</p>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>회원 정보 (Google 또는 Apple 계정 식별자, 이메일 주소, 이름)</li>
          <li>
            내 별 정보 (생년월일, 출생시간, 성별, 출생 도시, 직업, 연애·결혼 상태, 닉네임
            등)
          </li>
          <li>내 별 정보를 고치기 전의 기록</li>
          <li>태어난 시각 맞추기와 과거 확인 질문의 답</li>
          <li>두 별(궁합)을 위해 입력한 상대방 정보</li>
          <li>이야기(AI 상담) 기록 (질문 및 AI 답변)</li>
          <li>내 별·날씨·두 별 풀이와 정밀 관측 결과</li>
          <li>공유 링크와 그 열람 기록</li>
          <li>캘린더 연결 정보, 일정 풀이와 안내 글, 챙긴 한 줄</li>
          <li>앱 이용 기록, 답변 신고, 기기 알림 등록과 설정</li>
        </ul>
        <p>
          계정은 유지하면서 이야기 기록이나 고치기 전 내 별 정보 등 일부 데이터만
          삭제하고 싶으신 경우에도 같은 방법으로 요청하실 수 있습니다.
        </p>
      </Section>

      <Section title="3. 보관될 수 있는 데이터">
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            반복 가입으로 무료 이용 한도를 우회하는 일을 막기 위해 같은 로그인 계정으로는 탈퇴 후 365일 동안 다시 가입할 수 없습니다.
            이 기간에는 로그인 서비스, 계정 식별자 해시(SHA-256), 탈퇴일과 제한 종료일을 별도로 보관합니다.
            제한은 만료 시점에 자동으로 풀리며 관련 기록은 그다음 정리 작업에서 파기합니다.
            임시 계정과 심사용 계정에는 이 제한을 적용하지 않습니다.
          </li>
          <li>
            서버 접속 기록 등 자동 생성 로그는 수집일로부터 30일이 지나면 자동
            삭제됩니다.
          </li>
          <li>
            클라우드 서비스 제공업체의 시스템 백업 등에 일부 정보가 남아 있는 경우, 해당
            정보는 제공업체의 정책에 따라 삭제됩니다.
          </li>
          <li>관계 법령에 보존 의무가 있는 정보는 해당 기간 동안 보관 후 삭제됩니다.</li>
          
          <li>
            별가루 충전·사용·환불 기록 중 법령상 보존 대상은 정해진 기간(최대 5년) 동안
            분리 보관한 뒤 삭제합니다. 회원 탈퇴 시 남은 별가루는 소멸합니다.
          </li>
        </ul>
      </Section>

      <Section title="4. 참고">
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            앱에서 로그아웃하거나 앱을 삭제하는 것만으로는 서버에 저장된 데이터가 삭제되지
            않습니다.
          </li>
          <li>삭제된 데이터는 복구할 수 없습니다.</li>
          <li>계정을 삭제하면 그동안 만든 공유 링크도 닫혀 더 이상 열리지 않습니다.</li>
          <li>
            웹 ‘내 행성 찾기’는 입력한 생년월일을 저장하지 않으므로 따로 삭제할 정보가
            없습니다.
          </li>
          <li>
            개인정보 처리에 관한 자세한 내용은{" "}
            <a
              href="/paljaja/privacy"
              className="underline underline-offset-2 hover:text-foreground"
            >
              운명관측소 개인정보처리방침
            </a>
            을 확인해 주세요.
          </li>
        </ul>
      </Section>
    </LegalDoc>
  );
}
