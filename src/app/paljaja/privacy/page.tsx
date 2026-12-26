import type { Metadata } from "next";
import {
  LegalArticle,
  LegalDoc,
  LegalTd,
  LegalTh,
} from "@/components/legal/legal-doc";
import { SITE_URL } from "@/lib/site";

// 시행일을 2027-01-02에서 앞당겼습니다 (대표님 결정 2026-12-26).
const ANNOUNCED_ON = "2026-12-26";
const EFFECTIVE_ON = "2026-12-27";

/** "2027-01-20" → "2027년 1월 20일". 형식이 다르면 그대로 보여 준다. */
function toKoreanDate(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${m[1]}년 ${Number(m[2])}월 ${Number(m[3])}일`;
}

const ANNOUNCED_DATE = toKoreanDate(ANNOUNCED_ON);
const EFFECTIVE_DATE = toKoreanDate(EFFECTIVE_ON);

export const metadata: Metadata = {
  title: "운명관측소 개인정보처리방침",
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
      title="운명관측소 개인정보처리방침"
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
      <section
        aria-label="개인정보처리방침 개정 안내"
        className="rounded-sm border border-border bg-muted/40 px-4 py-3 text-sm leading-7 text-foreground/90 sm:text-[15px]"
      >
        <p className="font-semibold text-foreground">
          개인정보처리방침 개정 안내 ({ANNOUNCED_DATE} 공고 · {EFFECTIVE_DATE} 시행)
        </p>
        <p className="mt-1.5">
          휴대폰 캘린더를 연결해 다가오는 일정을 풀이하는 기능의 처리 항목, 외부 AI 전송, 보유
          기간과 연결 해제 방법을 추가했습니다. 캘린더는 이용자가 직접 연결한 경우에만 읽습니다.
          이야기에서 이미 제공 중인 음성 입력의 처리 방식도 안내합니다. 시행 전까지 적용되는{" "}
          <a className="underline" href="/paljaja/privacy/2026-12-17">2026년 12월 17일 시행본</a>도 확인할 수 있습니다.
        </p>
      </section>
      <LegalArticle no={1} title="개인정보의 처리 목적">
        <p>개발자는 다음의 목적을 위하여 필요한 최소한의 개인정보를 처리합니다.</p>
        <div className="space-y-4">
          <div>
            <Heading>1. 회원 식별 및 관리</Heading>
            <Items>
              <li>Google 또는 Apple 계정을 통한 로그인 및 이용자 식별</li>
              <li>재가입 제한 기간 동안 같은 로그인 계정의 반복 가입 방지</li>
              <li>이용자가 신고한 AI 답변의 안전성 검토 및 이용자 보호</li>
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
              <li>이야기에서 말로 메시지를 입력하는 음성 입력 제공</li>
              <li>이용자가 연결한 휴대폰 캘린더의 다가오는 일정에 맞춘 풀이와 안내 글 제공</li>
              <li>앱 안에서 이용자를 닉네임으로 부르기</li>
              <li>태어난 시각을 모르는 이용자의 태어난 시각 맞추기</li>
              <li>내 별 정보 고치기(입력 정보 정정) 및 고친 기록 관리</li>
              <li>행성 배치를 함께 살펴보는 정밀 관측 제공</li>
              <li>이용자가 선택한 풀이의 요약 또는 전체 내용을 공유하는 링크 제공</li>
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
        <div className="overflow-x-auto break-words [overflow-wrap:anywhere]">
        <table className="w-full min-w-[34rem] border-collapse text-xs leading-6 sm:text-sm">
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
                로그인 제공자(Google 또는 Apple), 제공자의 계정 식별자, 제공된 이메일 주소와 이름, 서비스 내부 회원 식별자. Apple에서 이메일 가리기를 선택하면 중계 이메일 주소를 전달받을 수 있습니다.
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
                대화를 정리한 리포트, 웹 검색이 사용된 경우 검색 결과의 출처 제목과 주소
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
                공유 링크 주소, 공유 요약(오행 행성·오행 분포·대표 한 줄·키워드), 선택한 경우 전체 풀이, 공유 링크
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
              <LegalTd>답변 신고 시</LegalTd>
              <LegalTd>신고한 계정, 답변 식별자, 사유 및 접수 일시</LegalTd>
              <LegalTd>신고한 답변 확인과 처리</LegalTd>
            </tr>
            <tr>
              <LegalTd>선택 알림</LegalTd>
              <LegalTd>기기 등록 토큰, 앱 설치 식별자, 회원 연결 정보, 알림 설정과 발송일, 알림의 맞춤 문구 및 이야기로 연결하기 위한 대화 식별자</LegalTd>
              <LegalTd>아침 날씨, 이야기와 캘린더 일정 알림 발송</LegalTd>
            </tr>
            <tr>
              <LegalTd>캘린더 정보(선택)</LegalTd>
              <LegalTd>
                (전송 후 저장하지 않음) 새로 확인하거나 제목이 바뀐 일정의 제목, 풀이 대상이 아닌 일정의
                시작·종료 시각
                <br />
                (저장) 풀이 대상 일정의 종류와 시작·종료 시각, 일정과 제목의 변경을 확인하는 해시값과
                분류 결과, 시간대, 앱이 만든 임의의 기기 식별값, 마지막 동기화 일시, 하루 이용 횟수
                <br />
                (생성) 일정 풀이, 이용자에게 보낸 안내 글, 좋아요 여부와 챙긴 한 줄
              </LegalTd>
              <LegalTd>일정 종류 분류, 일정에 맞춘 풀이와 알림 제공, 변경된 일정 반영, 이용 횟수 관리</LegalTd>
            </tr>
            <tr>
              <LegalTd>음성 입력(선택)</LegalTd>
              <LegalTd>
                이용자가 말로 입력한 음성과 이를 바꾼 글. 음성은 기기의 음성 인식 서비스가 처리하며,
                개발자의 서버로 보내거나 저장하지 않습니다. 바뀐 글은 이용자가 메시지로 보낸 경우에만
                이야기 정보로 저장합니다.
              </LegalTd>
              <LegalTd>음성을 메시지 초안으로 변환</LegalTd>
            </tr>
            <tr>
              <LegalTd>서비스 이용 기록</LegalTd>
              <LegalTd>
                화면 진입, 기능 이용, 오류 발생 등 앱 내 이용 이벤트와 그 발생 일시, 기능별
                무료 이용 횟수 확인을 위한 이용 내역. iPhone 무료판은 선택적인 화면 행동 분석을 전송하지 않으며, 공유 링크 발급과 이용 한도 등 서비스 운영 기록은 남습니다.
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
        </div>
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
            공유 링크를 받은 사람은 이용자가 선택한 요약 또는 전체 풀이를 볼 수 있습니다.
            공유를 중지하면 해당 링크로 더 이상 열람할 수 없습니다.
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
          <li>
            캘린더는 이용자가 앱에서 연결을 선택하고 휴대폰의 권한을 허용한 경우에만 읽습니다.
            연결하지 않아도 다른 기능을 이용할 수 있습니다.
          </li>
          <li>
            캘린더에서는 오늘부터 14일 안의 일정을 최대 100개까지 확인합니다. 종일 일정과 반복 일정은
            제외합니다. 일정을 만들거나 바꾸거나 지우지 않으며, 장소·메모·참석자 정보를 서버로 보내지
            않습니다.
          </li>
          <li>
            캘린더를 연결한 동안에는 앱을 닫아도 바뀐 일정을 확인합니다. Android는 약 3시간 간격으로
            확인하고, iPhone은 iOS가 정한 때에 확인합니다.
          </li>
          <li>
            Android에서는 비공개로 표시한 일정과 이용자가 소유하지 않은 캘린더의 일정을 제외합니다.
            iPhone에서는 이를 구별할 수 없어 비공개로 표시한 일정과 이용자가 편집할 수 있는 공유
            캘린더의 일정도 포함될 수 있습니다.
          </li>
          <li>
            일정 제목에는 다른 사람의 이름이나 민감한 정보가 들어 있을 수 있습니다. 이러한 제목의 전송을
            원하지 않으면 캘린더를 연결하지 않거나 연결을 해제해 주세요.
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
              관측 포함), 공유 정보, 서비스 이용 기록, 신고·알림 정보
            </Heading>
            <Items>
              <li>이 정보는 계정 삭제 시까지 보유합니다. 탈퇴 후 남는 기록은 제4조에서 안내합니다.</li>
              <li>
                닉네임 등 내 별 정보를 바꾸거나 지우면 화면과 이후 풀이에는 새 값만
                쓰입니다. 다만 고치기 전의 값은 고친 기록에 남을 수 있습니다.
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
            <Heading>5. 캘린더 정보</Heading>
            <Items>
              <li>일정 제목: 종류를 나누는 데 쓴 뒤 개발자의 데이터베이스와 로그에 저장하지 않음</li>
              <li>
                일정 종류와 시각, 해시값, 기기 식별값, 일정 풀이, 아직 보내지 않은 안내 글: 캘린더
                연결을 해제할 때까지. 30일 동안 동기화되지 않은 연결은 해제한 것으로 보고 삭제
              </li>
              <li>이미 보낸 안내 글, 좋아요와 챙긴 한 줄: 회원 탈퇴 시까지</li>
            </Items>
          </div>
          <div>
            <Heading>6. 법령상 보존 의무가 있는 정보</Heading>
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
            앱에서 홈 → 내 별 정보 · 고치기 → 계정 삭제를 선택하거나 제11조의 이메일로
            로그인 방법과 등록된 이메일 주소를 보내 주세요. 본인 확인 후 처리합니다.
          </li>
          <li>
            로그인 식별자, 이메일 주소, 표시 이름, 닉네임, 직접 입력한 출생 도시명과
            알림 기기 토큰, 이야기 대화 본문을 삭제하고 기존 로그인 세션을 종료합니다.
          </li>
          <li>
            반복 탈퇴와 가입으로 무료 이용 한도를 우회하는 행위를 방지하기 위해
            같은 로그인 계정의 재가입을 365일간 제한합니다. 이를 위해 로그인 제공자, 계정 식별자의 SHA-256 해시값,
            탈퇴일과 재가입 가능일을 별도로 기록합니다. 제한은 365일이 되는 시점에 자동으로 풀립니다.
            해시값은 같은 로그인 계정인지를 대조하는 데만 씁니다. 제한이 끝나면 정리 작업에서 파기합니다.
            임시 계정과 심사용 계정은 제외합니다. 제한이나 보관에 이의가 있으면 제11조의 이메일로 처리를 요청할 수 있습니다.
          </li>
          <li>
            생년월일시, 출생 좌표와 시간대, 성별, 직업과 관계 정보, 사주 원국과 고친 기록,
            과거 질문의 답변과 메모, 기존 풀이, 활동 기록, 알림 설정, 공유 내용과 신고 기록은
            계정 삭제 시 함께 삭제합니다.
          </li>
          <li>
            앱에서 캘린더 연결을 해제하면 더 이상 일정을 읽지 않고, 서버의 일정 정보와 아직 보내지 않은
            안내 글을 삭제합니다. 이미 보낸 안내 글과 챙긴 한 줄은 이야기 기록으로 남으며, 계정을
            삭제하면 함께 삭제됩니다.
          </li>
          <li>
            휴대폰 설정에서 캘린더 권한을 끄면 일정을 읽을 수 없습니다. 서버의 일정 정보는 앱이 권한
            변경을 확인해 서버에 연결된 때 또는 30일 동안 동기화되지 않은 때 삭제됩니다. 바로 삭제하려면
            앱에서 연결을 해제해 주세요.
          </li>
          <li>계정이 삭제되면 그동안 만든 공유 링크도 닫혀 더 이상 열리지 않습니다.</li>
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
      <LegalArticle no={5} title="개인정보의 처리위탁과 외부 서비스 이용">
        <p>
          Apple 로그인에는 Apple의 인증 서비스가 사용됩니다. 선택한 알림을 전달할 때
          Google Firebase Cloud Messaging과 Apple 푸시 알림 서비스를 사용합니다.
          이야기에서 웹 정보가 필요한 경우 질문을 바탕으로 만든 검색어를 외부 검색 서비스 Tavily에 보낼 수 있습니다.
          검색 출처 제목과 주소는 대화에 저장될 수 있습니다.
          iPhone에서 홈 → 내 별 정보 · 고치기 → AI 정보 제공을 열면 이 기기의 새 AI 요청에 대한 동의를 철회할 수 있습니다.
          철회하면 이 기기의 알림 등록도 해제합니다. 연결이 끊겨 해제하지 못하면 앱에 다시 접속할 때 재시도합니다.
          다른 기기의 알림은 해당 기기에서 각각 해제해 주세요.
        </p>
        <p>
          이야기의 음성 입력에는 기기의 음성 인식 서비스를 사용합니다. iPhone에서는 Apple, Android에서는
          Google 등 기기에 설정된 서비스가 음성을 처리하며, 기기와 설정에 따라 해당 업체의 서버에서 처리될 수 있습니다.
          이때 해당 업체의 개인정보처리방침이 적용됩니다. 원하지 않으면 음성 입력 대신 키보드로 입력해 주세요.
        </p>
        <p>
          인증과 결제는 선택한 플랫폼의 약관과 개인정보처리방침도 적용됩니다.
          아래 업체별 처리 내용은 기능에 따라 달라집니다. iPhone 무료 버전에서는 결제를 요청하지 않습니다.
        </p>
        <div className="overflow-x-auto break-words [overflow-wrap:anywhere]">
        <table className="w-full min-w-[34rem] border-collapse text-xs leading-6 sm:text-sm">
          <thead>
            <tr>
              <LegalTh>업체</LegalTh>
              <LegalTh>처리 업무</LegalTh>
              <LegalTh>처리 항목</LegalTh>
            </tr>
          </thead>
          <tbody>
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
              <LegalTd>Apple Inc.</LegalTd>
              <LegalTd>Apple 계정 인증과 iPhone 알림 전달</LegalTd>
              <LegalTd>로그인 인증 정보, 기기 토큰과 알림 내용(캘린더 연결 시 일정 종류가 포함될 수 있음)</LegalTd>
            </tr>
            <tr>
              <LegalTd>Google LLC (Firebase)</LegalTd>
              <LegalTd>앱 설치 구분과 푸시 알림 전달</LegalTd>
              <LegalTd>설치 식별자, 기기 토큰과 알림 내용(캘린더 연결 시 일정 종류가 포함될 수 있음)</LegalTd>
            </tr>
            <tr>
              <LegalTd>AlphaAI Technologies Inc. (Tavily)</LegalTd>
              <LegalTd>이야기에서 필요한 공개 웹 정보 검색</LegalTd>
              <LegalTd>질문의 내용을 바탕으로 만든 검색어</LegalTd>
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
              <LegalTd>AI 풀이·정밀 관측·이야기 답변 생성, 캘린더 일정 종류 분류와 일정 풀이·안내 글 생성</LegalTd>
              <LegalTd>제6조에 기재된 항목</LegalTd>
            </tr>
            <tr>
              <LegalTd>Vercel Inc.</LegalTd>
              <LegalTd>
                웹사이트(개인정보처리방침·공유 페이지·웹 ‘내 행성 찾기’) 운영
              </LegalTd>
              <LegalTd>
                웹 접속 정보, 공유 링크와 공유한 풀이, 웹 ‘내 행성 찾기’ 입력값(전달만 하고 저장하지 않음)
              </LegalTd>
            </tr>
          </tbody>
        </table>
        </div>
      </LegalArticle>
      <LegalArticle no={6} title="개인정보의 국외 이전">
        <p>
          서비스의 서버는 Microsoft Azure 한국 중부(서울) 리전에서, 데이터베이스는
          Supabase(AWS 서울 리전)에서 운영되며, 서버 로그도 Microsoft Azure 한국 중부
          리전에 보관됩니다. 다만 AI 풀이·정밀 관측·이야기 기능 제공 등을 위하여 다음
          정보가 국외로 전송되며, 클라우드 서비스의 인증·운영 과정에서 정보가 국외에서
          처리될 수 있습니다.
        </p>
        <p>
          요청하신 기능을 제공하는 계약의 이행에 필요한 국외 처리위탁·보관은
          「개인정보 보호법」 제28조의8 제1항 제3호 가목에 따라 아래와 같이 공개합니다.
          iPhone에서는 맞춤 풀이와 이야기 기능을 처음 사용할 때 외부 AI 정보 제공 여부를 직접 선택합니다.
          계정 인증·알림·검색 등 각 기능의 이용을 중단하는 방법은 표 아래에 안내합니다.
        </p>
        <div className="overflow-x-auto break-words [overflow-wrap:anywhere]">
        <table className="w-full min-w-[34rem] border-collapse text-xs leading-6 sm:text-sm">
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
              <LegalTd>기본 저장 지역은 미국입니다. 요청 처리에는 미국, 유럽, 아시아, 호주의 일부 지역을 이용할 수 있습니다.</LegalTd>
              <LegalTd>
                사주 원국 계산값(8글자·일간·오행·십신·납음 등), 운세 계산값, (입력 시)
                닉네임·직업·연애·결혼 상태, 두 별 관계 유형 및 궁합 계산값, 이야기 분야,
                이야기 질문과 최근 대화, 웹 검색을 한 경우 결과의 제목·주소·일부 내용, (정밀 관측 이용 시) 행성 배치
                계산값(행성의 자리, 인생 시기와 그 시작 나이 등), (캘린더 연결 시) 새로 확인하거나 바뀐
                일정의 제목, 일정 종류와 시작·종료 시각, 호칭, 계산한 기운, 최근 보낸 안내 글과 좋아요
                여부, 그날의 날씨 풀이 요약
              </LegalTd>
              <LegalTd>
                AI 풀이와 이야기 답변 생성, 캘린더 일정 분류와 일정 풀이·안내 글 생성 / 요청 시, 신청한 아침
                날씨를 미리 생성할 때, 캘린더를 연결·동기화할 때(앱을 닫은 동안 포함)와 안내 글을 만들 때 / 암호화된
                네트워크(HTTPS)를 통한 API 전송
              </LegalTd>
              <LegalTd>
                통상 입력·출력 후 30일 이내 삭제합니다. 예외는 아래와 같습니다.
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
              <LegalTd>Apple Inc. <a className="underline" href="https://www.apple.com/legal/privacy/contact/">개인정보 문의</a></LegalTd>
              <LegalTd>미국, 유럽연합 회원국, 영국 등 Apple 서비스 운영 국가</LegalTd>
              <LegalTd>Apple 인증 요청과 계정 연결 정보, 알림 기기 토큰, 맞춤 알림 문구와 해당 대화 식별자</LegalTd>
              <LegalTd>로그인이나 본인 확인 시 Apple 인증 통신, 기기 등록·알림 발송 시 암호화된 푸시 통신</LegalTd>
              <LegalTd>인증·전달에 필요한 기간과 법령상 의무 기간 동안 처리합니다. 계정 연결은 Apple 설정에서도 해제할 수 있습니다.</LegalTd>
            </tr>
            <tr>
              <LegalTd>Google LLC (Firebase) <a className="underline" href="https://firebase.google.com/support/privacy/">처리 안내와 문의</a></LegalTd>
              <LegalTd>미국 등 Google 데이터센터 운영 국가</LegalTd>
              <LegalTd>설치 식별자, 등록 토큰, 기기 정보, 맞춤 알림 문구와 해당 대화 식별자</LegalTd>
              <LegalTd>앱의 알림 등록 및 메시지 전달 시 암호화된 네트워크를 이용합니다.</LegalTd>
              <LegalTd>설치 식별자는 별도 삭제 요청이 있을 때까지 유지되고 요청 후 180일 이내에 백업까지 삭제됩니다. 알림 토큰 해제만으로 설치 식별자가 삭제되지는 않습니다.</LegalTd>
            </tr>
            <tr>
              <LegalTd>AlphaAI Technologies Inc. (Tavily) <a className="underline" href="mailto:support@tavily.com">support@tavily.com</a></LegalTd>
              <LegalTd>미국 등 검색 서비스 운영 국가</LegalTd>
              <LegalTd>질문에서 생성한 웹 검색어</LegalTd>
              <LegalTd>이야기에서 공개 웹 정보가 필요할 때 HTTPS로 전송합니다. 검색 제공업체에 질의가 전달될 수 있습니다.</LegalTd>
              <LegalTd>검색 서비스의 제공·개선에 필요한 기간과 법령상 보존 기간에 따릅니다. 일률적인 보유 일수는 공표되어 있지 않습니다.</LegalTd>
            </tr>
            <tr>
              <LegalTd>
                Vercel Inc.
                <br />
                (개인정보 문의: privacy@vercel.com)
              </LegalTd>
              <LegalTd>미국 등 Vercel의 서비스 운영 지역</LegalTd>
              <LegalTd>웹 접속 정보, 공유 링크와 공유한 풀이, 웹 ‘내 행성 찾기’ 입력값</LegalTd>
              <LegalTd>
                웹 페이지 제공 / 웹 이용 시마다 / 암호화된 네트워크(HTTPS)를 통한 전송
              </LegalTd>
              <LegalTd>
                웹 서버 실행 기록은 요금제별 보관 기간에 따라 처리하며 그 밖의 정보는 Vercel의 정책에
                따라 처리·보관 (웹 ‘내 행성 찾기’ 입력값은 전달만 하고 저장하지 않음)
              </LegalTd>
            </tr>
          </tbody>
        </table>
        </div>
        <ul className="list-disc space-y-1 pl-5 text-foreground/80">
          <li>
            Anthropic에 생년월일시로 계산한 사주와 행성 배치, 닉네임, 직업과 관계 정보,
            질문과 대화 등 풀이에 필요한 정보를 보냅니다. 질문에 직접 적은 정보도
            함께 전송되므로 개인을 알아볼 수 있는 정보는 입력하지 마세요.
          </li>
          <li>
            Anthropic의 상용 API 약관에 따라 전송된 정보는 AI 모델 학습에 쓰이지 않으며,
            Anthropic의 데이터 보관 정책에 따라 받은 날 또는 생성된 날부터 30일 이내에 자동
            삭제됩니다. 다만 Anthropic의 이용정책 위반 여부 검토 대상으로 자동 분류된 경우
            입력과 출력은 최대 2년, 안전성 분류 점수는 최대 7년 보관될 수 있습니다.
            법령상 의무나 별도 보관 약정이 있는 경우 해당 기간을 따릅니다.
          </li>
          <li>
            일정 제목은 종류를 나눌 때만 Anthropic에 보내며, 풀이와 안내 글을 만들 때는 제목 대신 일정
            종류와 시각을 보냅니다. Anthropic이 받은 제목의 보관에도 위의 보유 기간과 예외가 적용됩니다.
          </li>
          <li>
            캘린더 정보의 국외 이전을 원하지 않으면 캘린더를 연결하지 않거나 앱에서 연결을 해제할 수
            있습니다. 다른 AI 기능은 계속 이용할 수 있습니다.
          </li>
          <li>
            검색어에 본인이나 다른 사람을 알아볼 수 있는 정보, 건강 정보 등 민감한 정보나 아동의 정보를 적지 마세요.
            검색 정보는 <a className="underline" href="https://www.tavily.com/privacy">Tavily의 방침</a>에 따라 서비스 개선에 사용될 수 있습니다.
            검색 전송을 원하지 않으면 이야기에 웹 검색이 필요한 질문을 입력하지 않거나 이야기 기능을 사용하지 마세요.
          </li>
          <li>
            선택한 계정 인증을 이용하지 않으면 해당 방식으로 로그인할 수 없습니다. 알림은 앱과 기기 설정에서 해제할 수 있으며 이후 알림을 받지 않습니다.
            웹으로의 이전을 원하지 않으면 공유 링크를 만들거나 열지 말고 웹 ‘내 행성 찾기’를 이용하지 마세요.
            제11조의 문의처를 통해 이전 중단과 삭제를 요청할 수 있습니다.
          </li>
          <li>
            iPhone에서 AI 정보 제공을 허용하지 않아도 기본 행성과 오행 분포를 확인할 수 있습니다.
            AI 처리에 따른 국외 이전을 원하지 않는 경우 AI 풀이·이야기 기능 이용을 중단하거나 회원 탈퇴를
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
          <li>Google 또는 Apple 로그인 토큰의 서버 측 검증 및 자체 인증 토큰 발급</li>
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
            <a className="underline" href="/paljaja/privacy/2026-12-17">2026년 12월 16일 공고·12월 17일 시행본</a> —
            Apple 로그인, 기기 알림과 AI 처리 절차, 공유 범위, 계정 삭제 뒤 남는 정보와 재가입 제한 안내 추가
          </li>
          <li>
            <a className="underline" href="/paljaja/privacy/2026-11-27">2026년 11월 27일 공고·시행본</a> — 닉네임(선택)과 새 기능(태어난
            시각 맞추기·과거 확인 질문, 내 별 정보 고친 기록, 정밀 관측, 공유 링크, 웹 ‘내
            행성 찾기’)의 처리 정보, 별가루 구매 정보 추가 / Anthropic 전송 항목에 닉네임·행성
            배치 계산값 추가 / 위탁·국외 이전에 Google Play 결제·Vercel 추가, 업체별 문의처와
            보유·이용 기간 기재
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
      <p className="mt-8 text-sm">
        <a className="underline" href="/paljaja/support#credits">앱 자료 출처와 오픈소스 라이선스</a>
      </p>
    </LegalDoc>
  );
}
