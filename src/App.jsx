import React, { useMemo, useState } from 'react'

// Mallorca-style: text-first, image-free, high readability

const encode = (s) => encodeURIComponent(s)

const gmaps = {
  place: (q) => `https://www.google.com/maps/search/?api=1&query=${encode(q)}`,
  dir: (origin, destination, waypoints = [], travel = 'transit') => {
    const base = `https://www.google.com/maps/dir/?api=1`
    const wp = waypoints.length ? `&waypoints=${encode(waypoints.join('|'))}` : ''
    return `${base}&origin=${encode(origin)}&destination=${encode(destination)}&travelmode=${travel}${wp}`
  },
}

const originDefault = 'Sapporo Excel Hotel Tokyu'

const EXT = {
  hotel: {
    name: '삿포로 엑셀 호텔 도큐',
    agoda: 'https://www.agoda.com/ko-kr/sapporo-excel-hotel-tokyu/hotel/sapporo-jp.html?cid=1719676',
    map: gmaps.place('Sapporo Excel Hotel Tokyu'),
    addr: '〒064-0808 北海道札幌市中央区南8条西5丁目420',
  },
  tours: {
    biei: { name: '흰그림자 투어 (비에이/후라노)', link: 'https://www.whiteshadowtour.co.kr/tour/TourView?code=1683532114' },
    otaru: { name: '라쿠투어 (샤코탄 & 오타루)', link: 'https://smartstore.naver.com/rakutour/products/10149171855' },
  },
  eats: {
    crab: { name: '카니혼케(蟹本家) 삿포로역 본점', site: 'https://www.kani-honke.co.jp/en/location_sapporo.html', map: gmaps.place('Kani Honke Sapporo Station Main Branch') },
    soupcurry: { name: 'Suage+ (스아게) 수프카레', site: 'https://suage.info/', map: gmaps.place('Suage Sapporo') },
    jingisukan: { name: '삿포로 비어 가든 (징키스칸)', site: 'https://sapporo-bier-garten.jp/', map: gmaps.place('Sapporo Beer Garden') },
    k1: { name: '돈부리차야 (Nijo Market)', site: 'https://donburi.jp/en/', map: gmaps.place('Donburi Chaya Nijo Market') },
    k2: { name: '키타노 구르메테이 (Curb Market)', site: 'https://www.kitanogurume.co.jp/en/', map: gmaps.place('Kitanogurume-tei Sapporo') },
    izakaya: { name: '이자카야 炭火居酒屋 炎(えん)', site: 'https://www.hotpepper.jp/strJ000981454/', map: gmaps.place('炭火居酒屋 炎 札幌') },
  },
}

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-4">
    <h2 className="text-xl md:text-2xl font-bold">{title}</h2>
    {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
  </div>
)

const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-slate-200/60 bg-white p-5 md:p-6 shadow-[0_2px_16px_rgba(0,0,0,.05)] ${className}`}>{children}</div>
)

const Row = ({ label, children }) => (
  <div className="flex gap-3 items-start py-1.5">
    <div className="w-20 shrink-0 text-xs text-gray-500 font-medium">{label}</div>
    <div className="flex-1 text-[15px] leading-relaxed">{children}</div>
  </div>
)

const LinkBtn = ({ href, children }) => (
  <a href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm hover:bg-slate-50">
    {children} ↗
  </a>
)

const Badge = ({ children }) => (
  <span className="px-2 py-[3px] rounded-lg bg-sky-50 text-sky-700 border border-sky-100 text-[11px] font-semibold">{children}</span>
)

const Node = ({ time, title, link, note }) => (
  <div className="relative pl-6">
    <div className="absolute left-[6px] top-[8px] w-2 h-2 rounded-full bg-sky-500" />
    <div className="border-l border-sky-200/70 pl-4 -ml-[2px] py-2">
      <div className="flex gap-3">
        {time && <div className="w-14 text-xs text-gray-500 mt-[2px]">{time}</div>}
        <div className="flex-1">
          <div className="text-[15px] font-medium">{title}</div>
          {note && <div className="text-[13px] text-gray-600 mt-0.5">{note}</div>}
          {link && <a href={link} target="_blank" rel="noreferrer" className="text-sky-700 hover:text-sky-900 underline underline-offset-4 text-[13px] mt-0.5 inline-block">자세히 보기</a>}
        </div>
      </div>
    </div>
  </div>
)

export default function App() {
  const [origin, setOrigin] = useState(originDefault)

  const dayFlows = useMemo(() => ([
    {
      title: 'DAY 1 · 도착/스스키노/스프카레',
      badge: '도시 산책',
      nodes: [
        { time:'오후', title:`체크인 – ${EXT.hotel.name}`, link: EXT.hotel.agoda },
        { time:'저녁', title:`스프카레 – ${EXT.eats.soupcurry.name}`, link: EXT.eats.soupcurry.site, note:'대기 많음 · 웨이팅 감안' },
        { time:'밤', title:'스스키노 야경 · 라멘요코초', link: gmaps.place('Susukino Ramen Alley') },
      ],
      route: gmaps.dir(origin, 'Suage Sapporo', ['Susukino Ramen Alley']),
    },
    {
      title: 'DAY 2 · 비에이/후라노 (흰그림자)',
      badge: '투어',
      nodes: [
        { time:'종일', title: EXT.tours.biei.name, link: EXT.tours.biei.link, note:'청의 연못 · 패치워크길 · 팜 토미타' },
        { time:'저녁', title:`카이센동 – ${EXT.eats.k1.name}`, link: EXT.eats.k1.site },
      ],
    },
    {
      title: 'DAY 3 · 샤코탄/오타루 (라쿠투어)',
      badge: '투어',
      nodes: [
        { time:'주간', title: EXT.tours.otaru.name, link: EXT.tours.otaru.link, note:'샤코탄 곶 · 오타루 운하' },
        { time:'저녁', title:'이자카야 엔(炎) · 노미호다이', link: EXT.eats.izakaya.site },
      ],
    },
    {
      title: 'DAY 4 · 비어 가든/출국',
      badge: '귀국',
      nodes: [
        { time:'오전', title:'오도리 공원 · 빨간벽돌 청사', link: gmaps.place('Odori Park Sapporo') },
        { time:'점심', title: EXT.eats.jingisukan.name, link: EXT.eats.jingisukan.site },
        { time:'이동', title:'삿포로 → 신치토세 공항' },
      ],
      route: gmaps.dir(origin, 'Sapporo Beer Garden'),
    },
  ]), [origin])

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <main className="max-w-3xl md:max-w-4xl lg:max-w-5xl mx-auto px-4 md:px-6 py-10 space-y-8">
        {/* HEADER */}
        <Card>
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <div className="text-[11px] text-gray-500">Sapporo · 3박4일 · Custom</div>
                <h1 className="text-3xl md:text-4xl font-extrabold leading-tight">삿포로 3박4일 일정</h1>
                <p className="text-gray-600 text-[15px]">paks_h의 동선과 맛집 추천</p>
              </div>
              <div className="hidden md:flex gap-2">
                <a href={EXT.hotel.agoda} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900 text-white text-sm hover:bg-black">숙소 보기</a>
                <a href={EXT.hotel.map} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-sm hover:bg-slate-50">호텔 지도</a>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <Row label="숙소">{EXT.hotel.name}</Row>
              <Row label="주소">{EXT.hotel.addr}</Row>
            </div>
            <div className="grid sm:grid-cols-[1fr_auto] gap-3">
              <div>
                <label className="text-[11px] text-gray-500">출발지(경로 계산용)</label>
                <input value={origin} onChange={(e)=>setOrigin(e.target.value)} placeholder="Sapporo Excel Hotel Tokyu"
                  className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-sky-200" />
              </div>
              <div className="flex items-end">
                <a href={gmaps.dir(origin,'New Chitose Airport')}
                   target="_blank" rel="noreferrer"
                   className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-600 text-white text-sm hover:bg-sky-700">공항 경로</a>
              </div>
            </div>
          </div>
        </Card>

        {/* 일정 & 동선 */}
        <Card>
          <div className="flex items-center justify-between mb-2">
            <SectionTitle title="일정 & 동선" subtitle="가독성 중심의 타임라인" />
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {dayFlows.map((day, idx) => (
              <div key={idx} className="space-y-1.5">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-lg font-semibold">{day.title}</div>
                  <Badge>{day.badge}</Badge>
                </div>
                {day.nodes.map((n,i)=> <Node key={i} {...n} />)}
                {day.route && <a href={day.route} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-sky-700 hover:text-sky-900 underline underline-offset-4 text-sm">Google 지도 경로 열기</a>}
              </div>
            ))}
          </div>
        </Card>

        {/* 핵심 맛집 */}
        <Card>
          <SectionTitle title="핵심 맛집" subtitle="가장 많이 찾는 대표 맛집 위주" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[EXT.eats.crab, EXT.eats.soupcurry, EXT.eats.jingisukan, EXT.eats.k1, EXT.eats.k2, EXT.eats.izakaya].map((r, i) => (
              <div key={i} className="rounded-xl border p-4">
                <div className="text-[15px] font-medium">{r.name}</div>
                <div className="mt-2 flex gap-2 flex-wrap">
                  <LinkBtn href={r.site}>공식 사이트</LinkBtn>
                  <LinkBtn href={r.map}>지도</LinkBtn>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* 투어 & 정보 */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <SectionTitle title="투어 · 예약" />
            <ul className="list-disc list-inside text-[15px] text-slate-800 space-y-2">
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.biei.link} target="_blank" rel="noreferrer">{EXT.tours.biei.name}</a></li>
              <li><a className="text-sky-700 hover:text-sky-900 underline underline-offset-4" href={EXT.tours.otaru.link} target="_blank" rel="noreferrer">{EXT.tours.otaru.name}</a></li>
            </ul>
          </Card>
          <Card>
            <SectionTitle title="팁" />
            <ul className="text-[15px] text-slate-800 space-y-2">
              <li>JR 쾌속 에어포트: 공항 ↔ 삿포로역 약 37–40분</li>
              <li>스스키노 이동은 지하철 난보쿠/도호/도자이선 환승 활용</li>
              <li>눈·비 예보 시 여유 있는 이동시간 확보</li>
            </ul>
          </Card>
        </div>

        <footer className="text-center text-xs text-gray-400 py-8">© {new Date().getFullYear()} Sapporo Trip · Built for <b>paks_h</b> · <a className="underline underline-offset-4 hover:text-gray-500" href="https://instagram.com/paks_h" target="_blank" rel="noreferrer">인스타그램</a></footer>
      </main>
    </div>
  )
}
