import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { ELEMENT_META, SHARE_APP_NAME, fetchSharedSaju, type ShareElement } from "@/lib/saju-share";

export const alt = `${SHARE_APP_NAME} — 공유된 별 이야기`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const coverFont = join(process.cwd(), "src/app/paljaja/s/gaegu-share-cover.ttf");
const SURFACE_MARKS: Record<ShareElement, string> = {
  wood: "M77 128 Q157 102 241 127 M70 154 Q160 176 250 142 M83 187 Q145 203 230 182",
  fire: "M116 106 L126 110 M147 121 L160 125 M192 112 L206 108 M106 153 L120 148 M184 158 L199 165 M142 187 L158 183 M184 205 L197 200",
  earth: "M88 147 Q154 135 233 142 M91 179 Q161 188 225 173",
  metal: "M93 115 C141 76 168 124 224 107 M81 140 C129 94 171 147 239 125 M76 164 C134 118 160 169 242 148 M82 185 C137 139 168 191 238 171 M103 208 C149 158 174 218 225 195 M133 230 C169 206 190 234 207 218",
  water: "M97 131 Q149 99 220 134 M82 161 Q147 127 236 164 M91 186 Q166 155 230 189",
};

function CoverPlanet({ element, color }: { element: ShareElement; color: string }) {
  return (
    <svg width="340" height="340" viewBox="0 0 320 320">
      <circle cx="160" cy="160" r="142" stroke={color} strokeDasharray="2 7" fill="none" />
      <circle cx="160" cy="160" r="122" stroke={color} strokeOpacity=".45" fill="none" />
      <path d="M160 12v30m0 236v30M12 160h30m236 0h30 M64 71h16m-8-8v16 M242 233h20m-10-10v20" fill="none" stroke="#7A5325" />
      {element === "earth" ? (
        <ellipse cx="160" cy="160" rx="121" ry="23" transform="rotate(-17 160 160)" stroke="#7A5325" strokeWidth="2" fill="none" />
      ) : null}
      <circle cx="160" cy="160" r="83" fill={color} fillOpacity=".6" stroke="#4D3826" strokeWidth="2" />
      <path d="M96 117 Q128 76 178 87" fill="none" stroke="#FFFEF9" strokeWidth="3" strokeLinecap="round" strokeOpacity=".8" />
      <path d={SURFACE_MARKS[element]} fill="none" stroke="#472B19" strokeOpacity=".56" strokeWidth="2" strokeLinecap="round" />
      {element === "earth" ? (
        <path d="M43 197 Q151 195 277 126" fill="none" stroke="#7A5325" strokeWidth="2" />
      ) : null}
      <circle cx="82" cy="238" r="3" fill={color} />
      <circle cx="239" cy="79" r="2.5" fill={color} />
    </svg>
  );
}

interface Params {
  params: Promise<{ code: string }>;
}

export default async function SharedSajuOpenGraphImage({ params }: Params) {
  const { code } = await params;
  const [shared, font] = await Promise.all([
    fetchSharedSaju(code, { record: false }),
    readFile(coverFont),
  ]);
  const element = shared?.summary.element;
  const planet = element ? ELEMENT_META[element] : null;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: 52,
          background: "#FBF8F0",
          color: "#1A1714",
          fontFamily: "Gaegu",
          fontWeight: 700,
        }}
      >
        <div
          style={{
            display: "flex",
            flex: 1,
            alignItems: "center",
            justifyContent: "space-between",
            padding: "44px 75px",
            backgroundColor: planet ? `${planet.color}24` : "#F0EBDF",
            backgroundImage: "radial-gradient(#8b6b4237 1px, transparent 1px)",
            backgroundSize: "16px 16px",
            border: "2px solid #BBAA8B",
            borderRadius: 26,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", width: planet ? 540 : "100%" }}>
            <div style={{ display: "flex", fontSize: 35, marginBottom: 18 }}>{SHARE_APP_NAME}</div>
            <div style={{ display: "flex", fontSize: planet ? 108 : 68, lineHeight: 1.1 }}>
              {planet ? `${planet.planet}의 별` : "더 이상 볼 수 없는 공유입니다"}
            </div>
            <div style={{ display: "flex", marginTop: 18, fontSize: 38, color: "#4D463B" }}>
              {planet ? "내 별 관측 기록" : "앱에서 나의 별 이야기를 확인해 보세요"}
            </div>
          </div>
          {element && planet ? <CoverPlanet element={element} color={planet.color} /> : null}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: "Gaegu", data: font, weight: 700, style: "normal" }],
    },
  );
}
